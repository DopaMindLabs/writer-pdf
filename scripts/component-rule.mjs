import { basename } from 'node:path';

const componentName = (node) => {
  if (node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') return node.id?.name;
  if (node.type !== 'VariableDeclarator') return;
  const init = node.init;
  if (['FunctionExpression', 'ArrowFunctionExpression'].includes(init?.type)) return node.id.name;
  if (init?.type !== 'CallExpression') return;
  const callee = init.callee;
  const name = callee.type === 'MemberExpression' ? callee.property.name : callee.name;
  if (name === 'memo' || name === 'forwardRef') return node.id.name;
};

/** Story objects are examples. Named component definitions belong in their own files. */
export const componentRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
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
    return { VariableDeclarator: check, FunctionDeclaration: check, ClassDeclaration: check };
  },
};
