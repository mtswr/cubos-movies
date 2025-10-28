import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })
  
  if (request.nextUrl.pathname === '/') {
    if (token) {
      return NextResponse.redirect(new URL('/movies', request.url))
    }
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  if (request.nextUrl.pathname.startsWith('/movies') || 
      request.nextUrl.pathname.startsWith('/api/movies') ||
      request.nextUrl.pathname.startsWith('/api/users')) {
    
    if (!token) {
      const loginUrl = new URL('/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  if (token && (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register')) {
    return NextResponse.redirect(new URL('/movies', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/',
    '/movies/:path*',
    '/api/movies/:path*',
    '/api/users/:path*',
    '/login',
    '/register'
  ]
}
