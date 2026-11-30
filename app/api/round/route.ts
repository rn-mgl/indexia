import { env } from "@/app/src/configs/env.config";
import { ApiResponse } from "@/app/src/interfaces/api.interface";
import { extractApiError } from "@/app/src/utils/api.util";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const url = env.SERVER_URL;
    const cookies = req.headers.get("cookie") ?? "";

    const response = await fetch(`${url}/round`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: cookies,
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

    return NextResponse.json({ success: false, data: { message } }, { status });
  }
}
