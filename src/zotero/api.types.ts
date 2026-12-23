export interface Permissions {
  readonly library: boolean;
  readonly write: boolean;
  readonly files: boolean;
  readonly notes: boolean;
}
export type Transport = (url: string, init: RequestInit) => Promise<Response>;
export interface Connection {
  readonly account: string;
  readonly server: string;
  readonly permissions: Permissions;
  readonly signal?: AbortSignal;
  readonly request: (path: string, init?: RequestInit) => Promise<Response>;
  readonly download?: (key: string) => Promise<Blob>;
  readonly upload?: (url: string, file: File) => Promise<void>;
}
export type Client = Connection;
