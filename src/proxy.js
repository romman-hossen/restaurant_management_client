import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Next.js runs this before it opens one of the pages below. Without a login it
// goes to the login page, and after that back to the page that was asked for.
// This only looks if there is a login cookie. If the login is real is checked
// by the pages (RequireLogin) and by the restaurant server.
export function proxy(request) {
  if (getSessionCookie(request)) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const login = new URL("/login", request.url);
  login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

// Open to everybody: home, login, register, forgot password, and contact (for
// somebody who cannot log in)
export const config = {
  matcher: [
    "/menu/:path*",
    "/items/:path*",
    "/categories/:path*",
    "/reservations/:path*",
    "/orders/:path*",
    "/about/:path*",
    "/cart/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
};
