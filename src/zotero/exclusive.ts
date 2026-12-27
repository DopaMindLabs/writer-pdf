export const exclusive = <T>(id: string, action: () => Promise<T>) => navigator.locks.request('research:' + id, action);
