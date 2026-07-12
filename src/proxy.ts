import { NextResponse } from "next/server";

// The refresh cookie is set by the backend on its own origin (Railway), so
// this middleware cannot see it from the frontend origin (Netlify). The
// dashboard layout handles the auth check client-side by calling
// /auth/refresh with credentials, which does read the cross-origin cookie.
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
