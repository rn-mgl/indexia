export type ApiMethod = "GET" | "POST" | "PATCH" | "DELETE";

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; data: { message: string; status: number } };

// What Next hands to every "[identifier]" route.
export interface IdentifierContext {
  params: Promise<{ identifier: string }>;
}
