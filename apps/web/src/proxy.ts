import { type NextRequest, NextResponse } from "next/server";
import { createContentSecurityPolicy } from "./security/content-security-policy";

export function proxy(request: NextRequest) {
  const nonce = crypto.randomUUID().replaceAll("-", "");
  const apiOrigin =
    process.env.NEXT_PUBLIC_API_ORIGIN ?? "http://localhost:3001";
  const policy = createContentSecurityPolicy(nonce, apiOrigin);
  const requestHeaders = new Headers(request.headers);

  // O Next lê o nonce do CSP da requisição e o replica nos scripts internos.
  requestHeaders.set("Content-Security-Policy", policy);
  requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({
    request: { headers: requestHeaders }
  });
  response.headers.set("Content-Security-Policy", policy);

  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" }
      ]
    }
  ]
};
