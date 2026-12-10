// Runs before rendering. Kept fast: no data fetching.
// 1. ?page=1 → 308 to the same URL without it (must happen before streaming so it's a real HTTP redirect).
// 2. Teacher-only areas need the session cookie; the dashboard layout still verifies the session server-side.
import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "to_session"; // keep in sync with lib/api/session.ts

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (searchParams.get("page") === "1") {
    const url = request.nextUrl.clone();
    url.searchParams.delete("page");
    return NextResponse.redirect(url, 308);
  }

  const needsSession = pathname.startsWith("/dashboard") || pathname.startsWith("/account/register/") || pathname === "/account/verify";
  if (needsSession && !request.cookies.has(SESSION_COOKIE)) {
    const url = request.nextUrl.clone();
    if (pathname.startsWith("/dashboard")) {
      url.pathname = "/account/login";
      url.search = `?next=${encodeURIComponent(pathname)}`;
    } else {
      url.pathname = "/account/register";
      url.search = "";
    }
    return NextResponse.redirect(url, 307);
  }

  return NextResponse.next();
}

export const config = {
  // Skip static files, image optimisation and metadata files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|sitemap/).*)"],
};
