import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Role-based redirect after login
    if (pathname === "/login" && token) {
      const role = token.role as string;
      let redirectUrl = "/";
      if (role === "ADMIN") {
        redirectUrl = "/admin";
      } else if (role === "VENDOR") {
        redirectUrl = "/vendor";
      } else if (role === "CUSTOMER") {
        redirectUrl = "/";
      }
      return NextResponse.redirect(new URL(redirectUrl, req.url));
    }

    // Check for admin routes
    if (pathname.startsWith("/admin")) {
      if (token?.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", req.url));
      }
    }

    // Optional: Protect vendor routes
    if (pathname.startsWith("/vendor") && token?.role !== "VENDOR") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        // Admin routes require admin token
        if (pathname.startsWith("/admin")) {
          return !!token && token.role === "ADMIN";
        }
        // Vendor routes require vendor token
        if (pathname.startsWith("/vendor")) {
          return !!token && token.role === "VENDOR";
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/vendor/:path*", "/login"]
};
