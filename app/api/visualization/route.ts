import { proxyRequest } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  return proxyRequest(req, "/visualization");
}
