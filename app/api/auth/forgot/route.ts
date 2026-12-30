import { auth } from "@/libs/auth.lib";
import {
  errorResponse,
  getAuthHeaders,
  successResponse,
} from "@/utils/route.util";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const reset = await auth.requestPasswordReset(
      { email },
      { headers: getAuthHeaders(req) },
    );

    if (reset.error) return errorResponse(reset.error);

    return successResponse({ message: "Password reset email has been sent." });
  } catch (error) {
    return errorResponse(error);
  }
}
