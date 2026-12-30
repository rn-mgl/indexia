import { auth } from "@/libs/auth.lib";
import {
  errorResponse,
  getAuthHeaders,
  successResponse,
} from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const resend = await auth.sendVerificationEmail(
      { email },
      { headers: getAuthHeaders(req) },
    );

    if (resend.error) return errorResponse(resend.error);

    return successResponse({ message: "Email verification has been sent." });
  } catch (error) {
    return errorResponse(error);
  }
}
