import type { IdentifierContext } from "@/interfaces/api.interface";
import { proxyIdentifier } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function PATCH(req: NextRequest, context: IdentifierContext) {
  return proxyIdentifier(req, "/judge", context);
}
