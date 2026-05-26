import { SignJWT } from 'jose'
import { cookies } from 'next/headers'

// In production, move this to an environment variable (.env.local)
const SECRET = new TextEncoder().encode('your-super-secret-key-change-this-in-production')

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    // Slide 12 Hardcoded Credentials
    if (email === 'admin@test.com' && password === 'password123') {
      
      // Sign JWT Token using jose
      const token = await new SignJWT({ id: 1, role: 'admin' })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('8h')
        .sign(SECRET)

      // Set cookie secure parameters via next/headers
      const cookieStore = await cookies()
      cookieStore.set('session', token, {
        httpOnly: true, // Prevents XSS attacks
        secure: true,   // Accessible only over HTTPS
        sameSite: 'lax',// CSRF protection
        maxAge: 60 * 60 * 8, // 8 hours duration
        path: '/',
      })

      return Response.json({ ok: true })
    }

    return Response.json({ error: 'Invalid credentials' }, { status: 401 })
  } catch (err) {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }
}