import type { ToastOptions } from "@/interfaces/toast.interface";

export const VERIFY_COPY = {
  verifying: {
    title: "Verifying your email...",
    description: "Hang tight, this only takes a moment.",
  },
  success: {
    title: "Email verified",
    description: "You can proceed to log in",
  },
  failed: {
    title: "This link isn't valid",
    description: "It may have been copied incorrectly, or it was already used. Request a fresh link to continue.",
  },
};

export const AUTH_PROVIDERS = [
  { id: "github", label: "GitHub" },
  { id: "google", label: "Google" },
] as const;

export const LOGIN_HEADER_LINK = { href: "/auth/register", label: "Sign up" };

export const LOGIN_POINTS = [
  "Pick up where your last round ended",
  "Every game keeps its own win streak",
  "A new round starts every 5 minutes",
];

export const REGISTER_HEADER_LINK = { href: "/auth/login", label: "Sign in" };

export const REGISTER_POINTS = [
  "No card, no real money",
  "Sorting, search and maze races",
  "A new round every 5 minutes",
];

export const SENDING_POINTS = [
  "Keeps your credits and streak safe",
  "Secure token",
  "Takes less than a minute",
];

export const VERIFY_POINTS = [
  "The link in your email does this automatically",
  "Links expire after 1 hour",
  "Each link can only be used once",
];

export const FORGOT_POINTS = [
  "Your credits and streak stay as they are",
  "Links expire after 1 hour",
  "Each link can only be used once",
];

export const RESET_POINTS = [
  "At least 8 characters",
  "Links expire after 1 hour",
  "Each link can only be used once",
];

// Clearer words for some of better-auth's errors. The rest are shown as they are.
export const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_TOKEN: "This link isn't valid any more. Request a new one.",
  TOKEN_EXPIRED: "This link has expired. Request a new one.",
  INVALID_PASSWORD: "Your current password isn't right.",
};

export const LOGIN_PATH = "/auth/login";

export const AUTH_API_PATH = "/api/auth";

// What "?action=" can be on our auth routes.
export const AUTH_ACTIONS = {
  login: "login",
  register: "register",
  forgot: "forgot",
  sending: "sending",
  verify: "verify",
  reset: "reset",
  password: "password",
  session: "session",
} as const;

export const PASSWORD_MISMATCH_TOAST = {
  title: "Passwords don't match",
  message: "Type the same new password in both fields.",
};

// What "?notice=" on the login page can say about how the player got there.
export const LOGIN_NOTICES: Partial<Record<string, ToastOptions>> = {
  ended: { title: "Your session ended", message: "Please sign in again to continue." },
  required: { title: "Sign in to continue", message: "You're signed out, or your session has ended." },
};

export const SESSION_ENDED_PATH = `${LOGIN_PATH}?notice=ended`;

export const SIGN_IN_REQUIRED_PATH = `${LOGIN_PATH}?notice=required`;
