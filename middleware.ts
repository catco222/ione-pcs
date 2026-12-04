import { NextResponse, type NextRequest } from "next/server";

/** Scanner / exploit probes that should never hit app rendering. */
const BLOCKED_PATH =
  /^\/(?:wp-admin|wp-login|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|\.env|\.git|vendor\/phpunit|cgi-bin|actuator|solr|\.aws|admin\.php|setup\.php)/i;

const BLOCKED_EXT = /\.(?:php|asp|aspx|jsp|cgi|sql|bak|old|zip|tar|gz|rar)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (BLOCKED_PATH.test(pathname) || BLOCKED_EXT.test(pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  const response = NextResponse.next();

  // Long-cache fingerprinted static photos / hero art so bots and browsers
  // hit the CDN edge instead of origin after the first fetch.
  if (
    pathname.startsWith("/photos/") ||
    pathname.startsWith("/services/") ||
    pathname === "/hero-corsair-vengeance.webp"
  ) {
    response.headers.set(
      "Cache-Control",
      "public, max-age=31536000, immutable",
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Run on page/API probes and static photo paths. Skip Next internals.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
