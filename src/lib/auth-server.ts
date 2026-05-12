import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, isValidToken } from "@/lib/auth";

export async function hasActiveSession() {
  const cookieStore = await cookies();
  return isValidToken(cookieStore.get(AUTH_COOKIE_NAME)?.value);
}
