import type { ApiResponse } from "@/interfaces/api.interface";
import ApiError from "@/libs/api.lib";

export const extractApiError = (error: unknown) => {
  const message =
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
      ? error.message
      : "Something went wrong. Please try again.";

  const status: number =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
      ? error.status
      : 500;

  return {
    message,
    status,
  };
};

export const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

// Browser requests to our own API routes. Unwraps the data or throws an ApiError.
export const requestApi = async <T>(
  path: string,
  method: "GET" | "POST" = "GET",
  body?: unknown,
): Promise<T> => {
  const response = await fetch(path, {
    method,
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const resolve: ApiResponse<T> = await response.json();

  if (!resolve.success) {
    throw new ApiError(resolve.data.message, resolve.data.status);
  }

  return resolve.data;
};
