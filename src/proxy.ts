import { NextResponse, type NextRequest } from "next/server";
import { getProject } from "@/content/projects";

/**
 * Real 404 status for unknown project slugs.
 *
 * With Cache Components and Partial Prefetching, /projects/[slug] streams its static
 * shell before the page calls notFound(), so an unknown slug would render the
 * not-found UI with HTTP 200. `dynamicParams = false` is not available with Cache
 * Components, so the slug is checked here, before rendering starts.
 */
export function proxy(request: NextRequest) {
  // Project slugs are plain ASCII, so the raw path segment is compared as-is;
  // decoding would also throw on malformed escapes such as "%E0%A4%A".
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (getProject(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

export const config = {
  matcher: "/projects/:slug",
};
