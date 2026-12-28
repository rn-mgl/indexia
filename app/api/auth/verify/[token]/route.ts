import { auth } from "@/libs/auth.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  try {
    const { token } = await params;

    const verified = await auth.verifyEmail(
      { query: { token } },
      { headers: getAuthHeaders(req) },
    );

    if (verified.error) return errorResponse(verified.error);

    return successResponse({ message: "Account verified." });
  } catch (error) {
    return errorResponse(error);
  }
}
