import { cookies } from 'next/headers'

export async function POST() {
  const cookieStore = await cookies()
  
  // Deletes the cookie by setting maxAge to 0
  cookieStore.delete('session')

  return Response.json({ ok: true })
}