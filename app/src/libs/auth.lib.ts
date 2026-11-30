import { createAuthClient } from "better-auth/react";

export const auth = createAuthClient({
  basePath: "/auth",
  baseURL: process.env.SERVER_URL,
  fetchOptions: {
    credentials: "include",
  },
});
