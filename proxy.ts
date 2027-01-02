import { SIGN_IN_REQUIRED_PATH } from "@/configs/auth.config";
import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const session = getSessionCookie(req);

  if (!session) {
    return NextResponse.redirect(new URL(SIGN_IN_REQUIRED_PATH, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/indexia/:path*"],
};
