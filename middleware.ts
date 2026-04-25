import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export const middleware = auth((req) => {
  // Check if route is protected (/admin/*)
  if (req.nextUrl.pathname.startsWith('/admin')) {
    // If user is not authenticated, redirect to login
    if (!req.auth) {
      const loginUrl = new URL('/admin/login', req.nextUrl.origin);
      loginUrl.searchParams.set('callbackUrl', req.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/admin/:path*'],
};
