import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/case-study") {
    const id = request.nextUrl.searchParams.get("id");
    const projectSlugs: Record<string, string> = {
      "1": "fergus-james-jewelry",
      "2": "tantraa-events",
      "3": "karunya-ram-official",
    };
    if (id && projectSlugs[id]) {
      return NextResponse.redirect(
        new URL(`/case-study/${projectSlugs[id]}`, request.url),
        308
      );
    }
    if (!id) {
      return NextResponse.redirect(new URL("/work", request.url), 308);
    }
  }

  if (pathname === "/company") {
    return NextResponse.redirect(
      new URL(`/Company${search}`, request.url),
      308
    );
  }
  if (pathname === "/contact") {
    return NextResponse.redirect(
      new URL(`/Contact${search}`, request.url),
      308
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/company", "/contact", "/case-study"],
};
