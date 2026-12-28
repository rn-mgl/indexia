import { auth } from "@/libs/auth.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    let setCookies: string[] = [];

    const login = await auth.signIn.email(
      { email, password },
      {
        headers: getAuthHeaders(req),
        onSuccess: ({ response }) => {
          setCookies = response.headers.getSetCookie();
        },
      },
    );

    if (login.error) return errorResponse(login.error);

    return successResponse({ message: "Logged in successfully." }, setCookies);
  } catch (error) {
    return errorResponse(error);
  }
}
