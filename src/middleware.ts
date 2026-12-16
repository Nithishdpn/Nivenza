import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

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
  matcher: ["/company", "/contact"],
};
