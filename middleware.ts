import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBaseUrl } from "@/lib/app-url";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host");
  if (host === "www.acd-arc.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "acd-arc.com";
    return NextResponse.redirect(url, 301);
  }
  const token = request.cookies.get("acd_session_token")?.value;
  const base = getBaseUrl(request);

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (!token) {
      const loginUrl = new URL("/login", base);
      loginUrl.searchParams.set("error", "admin_required");
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Decode JWT payload in Edge runtime safely
      const payloadBase64 = token.split(".")[1];
      if (!payloadBase64) {
        throw new Error("Invalid token format");
      }
      const payloadJson = Buffer.from(payloadBase64, "base64").toString("utf-8");
      const payload = JSON.parse(payloadJson);

      // Check expiration
      if (payload.exp && Date.now() >= payload.exp * 1000) {
        const loginUrl = new URL("/login", base);
        loginUrl.searchParams.set("error", "session_expired");
        return NextResponse.redirect(loginUrl);
      }

      // Check ADMIN role
      if (payload.role !== "ADMIN" && payload.role !== "SUPER_ADMIN") {
        return NextResponse.redirect(new URL("/account?error=forbidden", base));
      }
    } catch {
      return NextResponse.redirect(new URL("/login", base));
    }
  }

  // Protect /account routes
  if (pathname.startsWith("/account")) {
    if (!token) {
      const loginUrl = new URL("/login", base);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};




