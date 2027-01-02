import { AUTH_API_PATH, SESSION_ENDED_PATH } from "@/configs/auth.config";
import type { ApiMethod, ApiResponse } from "@/interfaces/api.interface";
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

// Only our own errors are written for players. The browser's, such as "Failed to
// fetch" while offline, are not.
export const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof ApiError ? error.message : fallback;

// A full page load, so nothing from the ended session stays in memory. It never
// settles, which keeps loaders going and errors away until the page is gone.
export const goToLogin = () => {
  window.location.replace(SESSION_ENDED_PATH);

  return new Promise<never>(() => {});
};

// Browser requests to our own API routes. Files are sent as they are, anything
// else as JSON. Unwraps the data or throws an ApiError.
export const requestApi = async <T>(
  path: string,
  method: ApiMethod = "GET",
  body?: unknown,
): Promise<T> => {
  const isFile = body instanceof Blob;

  const response = await fetch(path, {
    method,
    cache: "no-store",
    headers: { "Content-Type": isFile ? body.type : "application/json" },
    body: isFile || body === undefined ? body : JSON.stringify(body),
  });

  const resolve: ApiResponse<T> | null = await response.json().catch(() => null);

  if (!resolve) {
    throw new ApiError("Something went wrong. Refresh the page and try again.", response.status);
  }

  if (!resolve.success) {
    // On the auth routes a 401 can also mean a wrong password or a bad link.
    if (resolve.data.status === 401 && !path.startsWith(AUTH_API_PATH)) return goToLogin();

    throw new ApiError(resolve.data.message, resolve.data.status);
  }

  return resolve.data;
};
