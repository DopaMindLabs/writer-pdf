export const exclusive = async <T>(id: string, action: () => Promise<T>) =>
  typeof navigator !== 'undefined' && 'locks' in navigator ? navigator.locks.request('research:' + id, action) : action();
