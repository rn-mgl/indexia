import { auth } from "@/libs/auth.lib";
import { errorResponse, getAuthHeaders, successResponse } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    let setCookies: string[] = [];

    const signout = await auth.signOut(
      {},
      {
        headers: { ...getAuthHeaders(req), cookie: req.headers.get("cookie") ?? "" },
        onSuccess: ({ response }) => {
          setCookies = response.headers.getSetCookie();
        },
      },
    );

    if (signout.error) return errorResponse(signout.error);

    return successResponse({ message: "Logged out successfully." }, setCookies);
  } catch (error) {
    return errorResponse(error);
  }
}
