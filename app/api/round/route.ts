import { env } from "@/app/src/configs/env.config";
import {
  ApiResponse,
  ServerResponse,
} from "@/app/src/interfaces/api.interface";
import ApiError from "@/app/src/libs/api.lib";
import { extractApiError } from "@/app/src/utils/api.util";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const url = env.SERVER_URL;
    const cookie = req.headers.get("cookie") ?? "";

    const response = await fetch(`${url}/round`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: cookie,
      },
      body: JSON.stringify(body),
    });

    const resolve = await response.json();

    const apiResponse: ApiResponse<{ data: object }> = {
      success: true,
      data: { data: resolve },
    };

    return NextResponse.json(apiResponse, { status: 200 });
  } catch (error) {
    const { message, status } = extractApiError(error);

    return NextResponse.json({ success: false, data: { message, status } }, { status });
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = env.SERVER_URL;
    const cookie = req.headers.get("cookie") ?? "";
    const search = req.nextUrl.search;

    const response = await fetch(`${url}/round${search}`, {
      method: "GET",
      cache: "no-store",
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

    return NextResponse.json({ success: false, data: { message, status } }, { status });
  }
}
