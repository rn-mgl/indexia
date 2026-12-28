import { proxyRequest } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  return proxyRequest(req, `/round/${encodeURIComponent(id)}`);
}
