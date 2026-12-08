import { env } from "@/app/src/configs/env.config";
import {
  ApiResponse,
  ServerResponse,
} from "@/app/src/interfaces/api.interface";
import ApiError from "@/app/src/libs/api.lib";
import { extractApiError } from "@/app/src/utils/api.util";
import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const session = getSessionCookie(req);

    console.log(session);

    const body = await req.json();

    const url = env.SERVER_URL;
    const cookie = req.headers.get("cookie") ?? "";

    const response = await fetch(`${url}/bet`, {
      method: "POST",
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

export async function GET(req: NextRequest) {
  try {
    const session = getSessionCookie(req);

    const cookie = req.headers.get("cookie") ?? "";

    const url = env.SERVER_URL;
    const searchParams = new URL(req.url).searchParams;
    const query = searchParams.toString();

    const response = await fetch(`${url}/bet?${query}`, {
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
