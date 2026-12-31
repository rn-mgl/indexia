import { env } from "@/configs/env.config";
import type { ApiResponse, IdentifierContext } from "@/interfaces/api.interface";
import ApiError from "@/libs/api.lib";
import { extractApiError } from "@/utils/api.util";
import { NextResponse, type NextRequest } from "next/server";

// Server-only helpers shared by the API route handlers.

// The address chain lets the backend limit logins per player, not per server.
export const getAuthHeaders = (req: NextRequest) => ({
  "content-type": "application/json",
  origin: env.ORIGIN,
  "x-forwarded-for": req.headers.get("x-forwarded-for") ?? "",
});

export const successResponse = (data: unknown, setCookies: string[] = []) => {
  const response = NextResponse.json({ success: true, data });

  for (const cookie of setCookies) {
    response.headers.append("set-cookie", cookie);
  }

  return response;
};

export const errorResponse = (error: unknown) => {
  const { message, status } = extractApiError(error);

  return NextResponse.json({ success: false, data: { message, status } }, { status });
};

export const unsupportedResponse = () => errorResponse(new ApiError("That request isn't supported.", 400));

// Forwards a request to the backend with the user's session cookie.
export const proxyRequest = async (req: NextRequest, path: string) => {
  try {
    // Kept as bytes, because reading a picture as text would break it.
    const body = req.method === "GET" ? null : await req.arrayBuffer();

    const response = await fetch(`${env.SERVER_URL}${path}${req.nextUrl.search}`, {
      method: req.method,
      cache: "no-store",
      headers: {
        "Content-Type": req.headers.get("content-type") ?? "application/json",
        cookie: req.headers.get("cookie") ?? "",
      },
      body: body?.byteLength ? body : undefined,
    });

    // A proxy in front of the backend answers with HTML while it is restarting.
    const resolve: ApiResponse<unknown> | null = await response.json().catch(() => null);

    if (!resolve) {
      throw new ApiError("The server isn't responding right now. Please try again.", 502);
    }

    if (!resolve.success) {
      throw new ApiError(resolve.data.message, resolve.data.status);
    }

    return successResponse(resolve.data);
  } catch (error) {
    return errorResponse(error);
  }
};

// Forwards a request about one item, such as "/round/:identifier".
export const proxyIdentifier = async (req: NextRequest, resource: string, context: IdentifierContext) => {
  const { identifier } = await context.params;

  return proxyRequest(req, `${resource}/${encodeURIComponent(identifier)}`);
};
