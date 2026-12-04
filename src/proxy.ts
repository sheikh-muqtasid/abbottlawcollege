import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: [
    /*
     * Match all requests except static files & images
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

export function proxy(request: NextRequest) {
  const isMaintenanceMode =
    process.env.MAINTENANCE_MODE === 'true' ||
    process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true';

  if (isMaintenanceMode) {
    // If it's an API route, return 404 response to prevent interactions
    if (request.nextUrl.pathname.startsWith('/api')) {
      return NextResponse.json(
        { error: '404 - Website and API endpoints are temporarily unavailable due to maintenance.' },
        { status: 404 }
      );
    }
  }

  return NextResponse.next();
}
