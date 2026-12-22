/** A copy of the list with one item moved up or down by one place. */
export const moveItem = <Item>(
  items: readonly Item[],
  index: number,
  step: -1 | 1,
): readonly Item[] => {
  const target = index + step;
  const item = items[index];
  if (item === undefined || target < 0 || target >= items.length) return items;
  const rest = items.filter((_, position) => position !== index);
  return [...rest.slice(0, target), item, ...rest.slice(target)];
};
