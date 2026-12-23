type Assert = (condition: boolean, message: () => string) => asserts condition;

export const invariant: Assert = (condition, message) => {
  if (!condition) throw new Error(message());
};
