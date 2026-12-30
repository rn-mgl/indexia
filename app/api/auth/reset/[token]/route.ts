import { auth } from "@/libs/auth.lib";
import ApiError from "@/libs/api.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  try {
    const { token } = await params;
    const { password } = await req.json();

    const reset = await auth.resetPassword(
      { newPassword: password, token },
      { headers: getAuthHeaders(req) },
    );

    if (reset.error?.code === "INVALID_TOKEN") {
      throw new ApiError("This link has expired or was already used. Request a new one.", 400);
    }

    if (reset.error) return errorResponse(reset.error);

    return successResponse({ message: "Password updated." });
  } catch (error) {
    return errorResponse(error);
  }
}
