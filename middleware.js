import { NextResponse } from 'next/server'

export function middleware(request) {
  const access = request.cookies.get('access')
  const path = request.nextUrl.pathname

  if (!access && (path.startsWith('/gift') || path.startsWith('/new-year'))) {
    return NextResponse.redirect(new URL('/', request.url))
  }
}

export const config = {
  matcher: ['/gift/:path*', '/new-year/:path*'],
}
