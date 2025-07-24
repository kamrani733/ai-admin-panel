import { NextRequest, NextResponse } from "next/server";

const publicPaths = [
  "/auth/login",
  "/auth/forgot-password",
  "/api/auth/login",
  "/api/auth/set-token",
  "/api/auth/logout",
];

const staticPaths = ["/_next", "/favicon.ico", "/public", "/images", "/icons"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (staticPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth-token");

  if (!token) {
    const loginUrl = new URL("/auth/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
