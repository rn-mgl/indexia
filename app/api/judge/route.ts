import { proxyRequest } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/judge");
}
