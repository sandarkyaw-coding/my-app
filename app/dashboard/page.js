'use client'

import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()

  async function handleLogout() {
    const res = await fetch('/api/auth/logout', { method: 'POST' })
    if (res.ok) {
      router.push('/login')
    }
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <p>Welcome! You are securely authenticated.</p>
      <button onClick={handleLogout} style={{ padding: '8px 12px', background: '#333', color: '#fff', cursor: 'pointer' }}>
        Log Out
      </button>
    </main>
  )
}