import { env } from "@/app/src/configs/env.config";
import type { ApiResponse, ServerResponse } from "@/app/src/interfaces/api.interface";
import ApiError from "@/app/src/libs/api.lib";
import { extractApiError } from "@/app/src/utils/api.util";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = env.SERVER_URL;
    const cookie = req.headers.get("cookie") ?? "";
    const gameType = req.nextUrl.searchParams.get("game_type") ?? "";

    const response = await fetch(
      `${url}/streak?game_type=${encodeURIComponent(gameType)}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          cookie,
        },
        cache: "no-store",
      },
    );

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
