// Every answer of the backend has this shape
export type ApiResponse<T> = { code: number; message: string; data: { attributes: T } };

export const getAttributes = <T>(response: ApiResponse<T>) => response.data.attributes;

type Token = { token: string; expires: string };
export type Tokens = { access: Token; refresh: Token };
