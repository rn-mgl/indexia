export type ServerResponse =
  | { success: true; data: unknown }
  | { success: false; data: { message: string; status: number } };

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; data: { message: string; status: number } };
