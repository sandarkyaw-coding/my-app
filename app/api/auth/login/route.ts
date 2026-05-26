import { SignJWT } from 'jose'
import { cookies } from 'next/headers'

const SECRET = new TextEncoder().encode('your-super-secret-key-change-this-in-production')

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const email = body?.email
    const password = body?.password

    if (email === 'admin@test.com' && password === 'password123') {
      const token = await new SignJWT({ id: 1, role: 'admin' })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('8h')
        .sign(SECRET)

      // Next.js 16 Asynchronous Cookie Handler Integration
      const cookieStore = await cookies()
      
      cookieStore.set('session', token, {
        httpOnly: true,
        secure: false, // Must remain false for localhost testing environments
        sameSite: 'lax',
        maxAge: 60 * 60 * 8,
        path: '/',
      })

      return Response.json({ ok: true })
    }

    return Response.json({ error: 'Invalid credentials' }, { status: 401 })
  } catch (err: any) {
    // 🔍 This sends the real internal crash reason back to the frontend screen!
    return Response.json(
      { 
        error: 'Internal Backend Error Hidden Crash Detected', 
        message: err?.message || String(err),
        stack: err?.stack || 'No stack trace available'
      }, 
      { status: 500 }
    )
  }
}