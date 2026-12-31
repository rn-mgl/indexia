import type { IdentifierContext } from "@/interfaces/api.interface";
import { proxyIdentifier } from "@/utils/route.util";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: IdentifierContext) {
  return proxyIdentifier(req, "/user", context);
}

export async function PATCH(req: NextRequest, context: IdentifierContext) {
  return proxyIdentifier(req, "/user", context);
}

export async function DELETE(req: NextRequest, context: IdentifierContext) {
  return proxyIdentifier(req, "/user", context);
}
