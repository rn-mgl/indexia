import { env } from "@/app/src/configs/env.config";
import {
  ApiResponse,
  ServerResponse,
} from "@/app/src/interfaces/api.interface";
import ApiError from "@/app/src/libs/api.lib";
import { extractApiError } from "@/app/src/utils/api.util";
import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  params: Promise<{ id?: string }>,
) {
  try {
    const session = getSessionCookie(req);

    const cookie = req.headers.get("cookie") ?? "";
    const url = env.SERVER_URL;

    const id = (await params).id;

    const body = await req.json();

    const response = await fetch(`${url}/bet/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        cookie: cookie,
      },
      body: JSON.stringify(body),
    });

    const resolve: ServerResponse = await response.json();

    if (!resolve.success) {
      throw new ApiError(resolve.data.message, resolve.data.status);
    }

    const apiResponse: ApiResponse<typeof resolve.data> = {
      success: true,
      data: resolve.data,
    };

    return NextResponse.json(apiResponse, { status: 200 });
  } catch (error) {
    const { message, status } = extractApiError(error);

    return NextResponse.json({ success: false, data: { message } }, { status });
  }
}

export async function GET(req: NextRequest, params: Promise<{ id?: string }>) {
  try {
    const session = getSessionCookie(req);

    const cookie = req.headers.get("cookie") ?? "";
    const id = (await params).id;
    const url = env.SERVER_URL;

    const response = await fetch(`${url}/bet/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        cookie: cookie,
      },
    });

    const resolve: ServerResponse = await response.json();

    if (!resolve.success) {
      throw new ApiError(resolve.data.message, resolve.data.status);
    }

    const apiResponse: ApiResponse<typeof resolve.data> = {
      success: true,
      data: resolve.data,
    };

    return NextResponse.json(apiResponse, { status: 200 });
  } catch (error) {
    const { message, status } = extractApiError(error);

    return NextResponse.json({ success: false, data: { message } }, { status });
  }
}
