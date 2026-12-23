import { basename } from 'node:path';

const componentExpression = (node) => {
  if (!node) return false;
  if (['FunctionExpression', 'ArrowFunctionExpression', 'ClassExpression'].includes(node.type)) return true;
  if (node.type !== 'CallExpression') return false;
  const callee = node.callee;
  const name = callee.type === 'MemberExpression' ? callee.property.name : callee.name;
  return name === 'memo' || name === 'forwardRef';
};

const componentName = (node) => {
  if (node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') return node.id?.name;
  if (node.type === 'VariableDeclarator' && componentExpression(node.init)) return node.id.name;
};

/** Story objects are examples. Named component definitions belong in their own files. */
export const componentRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      anonymous: 'Give the component a PascalCase name matching its file.',
      separate: 'Move {{name}} into its own component file. This file already defines {{first}}.',
      filename: 'Name this component file {{name}}.tsx.',
    },
  },
  create(context) {
    let first;
    const check = (node) => {
      const name = componentName(node);
      if (!name || !/^[A-Z]/.test(name)) return;
      if (first) {
        context.report({ node, messageId: 'separate', data: { name, first } });
        return;
      }
      first = name;
      if (basename(context.filename) !== name + '.tsx') context.report({ node, messageId: 'filename', data: { name } });
    };
    const checkDefault = (node) => {
      const value = node.declaration;
      const unnamed = ['FunctionDeclaration', 'ClassDeclaration'].includes(value.type) && !value.id;
      if (unnamed || componentExpression(value)) context.report({ node, messageId: 'anonymous' });
    };
    return {
      VariableDeclarator: check,
      FunctionDeclaration: check,
      ClassDeclaration: check,
      ExportDefaultDeclaration: checkDefault,
    };
  },
};
