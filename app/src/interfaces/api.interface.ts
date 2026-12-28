export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; data: { message: string; status: number } };
