import { AUTH_ACTIONS } from "@/configs/auth.config";
import { requestPasswordReset, sendVerification, signIn, signUp } from "@/utils/auth.util";
import { unsupportedResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  switch (req.nextUrl.searchParams.get("action")) {
    case AUTH_ACTIONS.login:
      return signIn(req);
    case AUTH_ACTIONS.register:
      return signUp(req);
    case AUTH_ACTIONS.forgot:
      return requestPasswordReset(req);
    case AUTH_ACTIONS.sending:
      return sendVerification(req);
    default:
      return unsupportedResponse();
  }
}
