import type { NextRequest, NextResponse } from "next/server";

export const AUTH_COOKIE_NAME = "next_task_token";
export const MOCK_AUTH_TOKEN = "mock-dashboard-session-token";

const VALID_EMAIL = "admin@example.com";
const VALID_PASSWORD = "password123";
const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export type LoginCredentials = {
  email: string;
  password: string;
};

export function validateCredentials(credentials: LoginCredentials) {
  return (
    credentials.email.trim().toLowerCase() === VALID_EMAIL &&
    credentials.password === VALID_PASSWORD
  );
}

export function isValidToken(token?: string) {
  return token === MOCK_AUTH_TOKEN;
}

export function isAuthorizedRequest(request: NextRequest) {
  return isValidToken(request.cookies.get(AUTH_COOKIE_NAME)?.value);
}

export function attachAuthCookie(response: NextResponse) {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: MOCK_AUTH_TOKEN,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ONE_DAY_IN_SECONDS,
    path: "/",
  });
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/",
  });
}
