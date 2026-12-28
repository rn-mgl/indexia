import { proxyRequest } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  return proxyRequest(req, `/judge/${encodeURIComponent(id)}/settle`);
}
