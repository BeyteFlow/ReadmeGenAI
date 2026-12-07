import { NextResponse, type NextRequest } from "next/server";

/**
 * /generate/<slug> is a form pre-fill route with no unique crawlable content.
 *
 * Two things must hold, and neither can be enforced reliably inside the page:
 *
 * 1. The status must be a real 404 for junk slugs. Calling notFound() in the
 *    page component runs after app/loading.tsx has already flushed a 200, so
 *    the page renders "Not Found" with a success status.
 * 2. The response must carry noindex, since the slug space is unbounded.
 *
 * Middleware runs before any streaming starts, so it can set both.
 */

// Exactly "owner/repo", arriving as one encoded path segment.
const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;

const NOINDEX = "noindex, follow";

function notFoundResponse(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/__not_found";
  const response = NextResponse.rewrite(url, { status: 404 });
  response.headers.set("X-Robots-Tag", NOINDEX);
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/generate/")) {
    return NextResponse.next();
  }

  // decodeURIComponent throws on malformed input such as /generate/%E0%A4%A,
  // which would surface as a 500 with no X-Robots-Tag. Treat it as invalid.
  let slug: string;
  try {
    slug = decodeURIComponent(pathname.slice("/generate/".length));
  } catch {
    return notFoundResponse(request);
  }

  const isValid = slug.length <= 140 && REPO_PATTERN.test(slug);

  if (isValid) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", NOINDEX);
    return response;
  }

  // Rewrite to the not-found route, which Next serves with a real 404 status.
  return notFoundResponse(request);
}

export const config = {
  matcher: "/generate/:path*",
};
