'use client'

// ⚠️ CRITICAL FIX: Make sure this is imported from 'next/navigation'
import { useRouter } from 'next/navigation' 

export default function DashboardPage() {
  const router = useRouter()

  async function handleLogout() {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) {
        router.push('/login')
      }
    } catch (err) {
      console.error("Logout failed:", err)
    }
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <p>Welcome! You are securely authenticated.</p>
      <button 
        onClick={handleLogout} 
        style={{ padding: '8px 12px', background: '#333', color: '#fff', cursor: 'pointer', borderRadius: '4px' }}
      >
        Log Out
      </button>
    </main>
  )
}