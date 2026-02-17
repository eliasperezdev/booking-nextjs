import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value

  const path = request.nextUrl.pathname
  
  const protectedPaths = ['/dashboard', '/bookings', '/admin', '/profile']
  
  const authPaths = ['/login', '/register']

  const isProtected = protectedPaths.some((p) => path.startsWith(p))
  if (isProtected && !token) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    return response
  }

  if (authPaths.includes(path) && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}