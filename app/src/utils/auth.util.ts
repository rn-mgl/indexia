import { AUTH_ERROR_MESSAGES } from "@/configs/auth.config";
import type { AuthCall } from "@/interfaces/auth.interface";
import ApiError from "@/libs/api.lib";
import { auth } from "@/libs/auth.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

// Server-only. One function for each action of the auth routes.

const getSessionHeaders = (req: NextRequest) => ({
  ...getAuthHeaders(req),
  cookie: req.headers.get("cookie") ?? "",
});

// Makes one better-auth call and passes on the cookies it sets.
const answerWith = async (message: string, call: AuthCall) => {
  try {
    let setCookies: string[] = [];

    const { error } = await call(({ response }) => {
      setCookies = response.headers.getSetCookie();
    });

    if (error) {
      const known = error.code ? AUTH_ERROR_MESSAGES[error.code] : undefined;

      return errorResponse(known ? new ApiError(known, error.status) : error);
    }

    return successResponse({ message }, setCookies);
  } catch (error) {
    return errorResponse(error);
  }
};

export const signIn = (req: NextRequest) =>
  answerWith("Logged in successfully.", async (onSuccess) => {
    const { email, password } = await req.json();

    return auth.signIn.email({ email, password }, { headers: getAuthHeaders(req), onSuccess });
  });

export const signUp = (req: NextRequest) =>
  answerWith("Registered successfully.", async () => {
    const { name, email, password } = await req.json();

    return auth.signUp.email({ name, email, password }, { headers: getAuthHeaders(req) });
  });

export const requestPasswordReset = (req: NextRequest) =>
  answerWith("Password reset email has been sent.", async () => {
    const { email } = await req.json();

    return auth.requestPasswordReset({ email }, { headers: getAuthHeaders(req) });
  });

export const sendVerification = (req: NextRequest) =>
  answerWith("Email verification has been sent.", async () => {
    const { email } = await req.json();

    return auth.sendVerificationEmail({ email }, { headers: getAuthHeaders(req) });
  });

export const verifyEmail = (req: NextRequest, token: string) =>
  answerWith("Account verified.", () =>
    auth.verifyEmail({ query: { token } }, { headers: getAuthHeaders(req) }),
  );

export const resetPassword = (req: NextRequest, token: string) =>
  answerWith("Password updated.", async () => {
    const { password } = await req.json();

    return auth.resetPassword({ newPassword: password, token }, { headers: getAuthHeaders(req) });
  });

// Ends every session and answers with a new one for this browser.
export const changePassword = (req: NextRequest) =>
  answerWith("Password changed.", async (onSuccess) => {
    const { current_password, new_password } = await req.json();

    return auth.changePassword(
      { currentPassword: current_password, newPassword: new_password, revokeOtherSessions: true },
      { headers: getSessionHeaders(req), onSuccess },
    );
  });

export const signOut = (req: NextRequest) =>
  answerWith("Logged out successfully.", (onSuccess) =>
    auth.signOut({}, { headers: getSessionHeaders(req), onSuccess }),
  );
