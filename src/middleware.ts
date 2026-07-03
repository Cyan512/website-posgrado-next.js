import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(peticion: NextRequest) {
  const respuesta = NextResponse.next();

  respuesta.headers.set("X-Frame-Options", "DENY");
  respuesta.headers.set("X-Content-Type-Options", "nosniff");
  respuesta.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  respuesta.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' https://res.cloudinary.com data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com"
  );

  return respuesta;
}

export const config = {
  matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
};
