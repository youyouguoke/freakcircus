import { NextRequest, NextResponse } from "next/server";

// Canonical host: www.freak-circus.com → freak-circus.com (301, preserve path+query).
// The worker route *.freak-circus.com/* would otherwise serve the full site on
// www as duplicate content (SEO audit 2026-10-13).
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  if (host === "www.freak-circus.com" || host === "www.freak-circus.com:443") {
    const url = req.nextUrl.clone();
    url.host = "freak-circus.com";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}
