import { NextResponse } from "next/server";

// Block the Keystatic admin and its API on deployed builds. Local `next dev`
// runs with NODE_ENV=development, so the admin still works on your laptop.
export function middleware() {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/keystatic",
    "/keystatic/:path*",
    "/api/keystatic/:path*",
  ],
};
