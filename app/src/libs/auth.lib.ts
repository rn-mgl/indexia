import { createAuthClient } from "better-auth/react";

export const auth = createAuthClient({
  basePath: "/auth",
  baseURL: process.env.BETTER_AUTH_URL,
  fetchOptions: {
    credentials: "include",
  },
});
