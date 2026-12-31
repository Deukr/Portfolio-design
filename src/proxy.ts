import { NextResponse } from "next/server";
import { storage } from "../keystatic.storage";

/**
 * Local mode has no sign-in, so the published site does not serve the admin or its API.
 * `npm run dev` is not affected, and another storage kind turns the block off.
 */
export function proxy() {
  if (process.env.NODE_ENV === "production" && storage.kind === "local") {
    return new NextResponse("Not found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/keystatic/:path*", "/api/keystatic/:path*"],
};
