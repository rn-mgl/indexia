import { auth } from "@/libs/auth.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    const register = await auth.signUp.email(
      { name, email, password },
      { headers: getAuthHeaders(req) },
    );

    if (register.error) return errorResponse(register.error);

    return successResponse({ message: "Registered successfully." });
  } catch (error) {
    return errorResponse(error);
  }
}
