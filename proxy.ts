import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/update-session";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

// Refresh Supabase sessions only on routes that use authentication.
// Public pages and Next.js assets stay independent of the auth service.
export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/brand/:path*",
    "/bsc/:path*",
    "/api/:path*",
    "/login",
    "/register",
    "/auth/:path*",
  ],
};
