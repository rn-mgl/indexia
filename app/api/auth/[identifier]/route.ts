import { AUTH_ACTIONS } from "@/configs/auth.config";
import type { IdentifierContext } from "@/interfaces/api.interface";
import { changePassword, resetPassword, signOut, verifyEmail } from "@/utils/auth.util";
import { unsupportedResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

// The identifier is the emailed token, or "me" for whoever is signed in.
export async function PATCH(req: NextRequest, context: IdentifierContext) {
  const { identifier } = await context.params;

  switch (req.nextUrl.searchParams.get("action")) {
    case AUTH_ACTIONS.verify:
      return verifyEmail(req, identifier);
    case AUTH_ACTIONS.reset:
      return resetPassword(req, identifier);
    case AUTH_ACTIONS.password:
      return changePassword(req);
    default:
      return unsupportedResponse();
  }
}

export async function DELETE(req: NextRequest) {
  switch (req.nextUrl.searchParams.get("action")) {
    case AUTH_ACTIONS.session:
      return signOut(req);
    default:
      return unsupportedResponse();
  }
}
