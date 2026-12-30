import { proxyRequest } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ family: string; algorithm: string }> },
) {
  const { family, algorithm } = await context.params;

  return proxyRequest(
    req,
    `/visualization/${encodeURIComponent(family)}/${encodeURIComponent(algorithm)}`,
  );
}
