import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode('your-super-secret-key-change-this-in-production')

export async function middleware(request) {
  // Read the session cookie token value Safely
  const token = request.cookies.get('session')?.value

  // If no token exists, route directly back to login
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    // Verify the authenticity of the cookie token using jose
    await jwtVerify(token, SECRET)
    return NextResponse.next() // Pass through if valid
  } catch (error) {
    // If expired or altered token structure detected, force a login redirect
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

// Route match configuration rule rules from Slide 14
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/users/:path*',
    '/api/users/:path*',
  ],
}