import { NextResponse, type NextRequest } from "next/server";

import { ROUTES } from "@/constants/routes";

const AUTH_ROUTES = [ROUTES.login, ROUTES.register];
const PROTECTED_PREFIXES = [ROUTES.dashboard];
const ACCESS_TOKEN_COOKIE = "accessToken";

// Best-effort only: the accessToken cookie set by scentreme-server
// (auth.controller.ts) is host-only with no `Domain` attribute, so it is
// only visible to this proxy when the frontend and backend share the
// exact same host (e.g. both on "localhost", different ports - cookies
// ignore port). If frontend/backend ever live on different hosts in
// production (e.g. app.example.com vs api.example.com), this cookie will
// NOT be present on requests to the frontend and this check becomes a
// no-op - real protection then relies on the client-side RoleGuard
// (components/auth/role-guard.tsx), which calls the backend directly and
// works regardless of host topology.
function decodeJwtRole(token: string): string | undefined {
  try {
    const payloadSegment = token.split(".")[1];
    if (!payloadSegment) return undefined;
    const normalized = payloadSegment.replace(/-/g, "+").replace(/_/g, "/");
    const json = Buffer.from(normalized, "base64").toString("utf-8");
    return (JSON.parse(json) as { role?: string }).role;
  } catch {
    return undefined;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (isProtectedRoute && !accessToken) {
    const loginUrl = new URL(ROUTES.login, request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && accessToken) {
    return NextResponse.redirect(new URL(ROUTES.home, request.url));
  }

  if (isProtectedRoute && accessToken) {
    const role = decodeJwtRole(accessToken);
    if (role !== "admin" && role !== "moderator") {
      return NextResponse.redirect(new URL(ROUTES.home, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
