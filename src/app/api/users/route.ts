import { NextResponse, type NextRequest } from "next/server";
import { getUsers, parseUserQuery } from "@/lib/users";

export function GET(request: NextRequest) {
  const query = parseUserQuery(request.nextUrl.searchParams);
  const result = getUsers(query);

  return NextResponse.json(result);
}
