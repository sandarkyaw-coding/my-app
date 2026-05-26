'use client'

import { useState, useEffect } from 'react'
import UserCard, { User } from '../components/UserCard'

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then((data: User[]) => setUsers(data))
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/api/users')
        .then((r) => r.json())
        .then((data: User[]) => setUsers(data))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  function handleAddMockUser() {
    const newUser: User = {
      id: Date.now(),
      name: `New User (${users.length + 1})`,
      role: 'viewer',
    }
    setUsers([...users, newUser])
  }

  function handleLocalDelete(id: number) {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Users Management</h1>
      <button onClick={handleAddMockUser} style={{ marginBottom: '20px', padding: '8px 12px' }}>
        Add Mock User (State Test)
      </button>
      
      <div>
        {users.map((u) => (
          <UserCard key={u.id} user={u} onDelete={handleLocalDelete} />
        ))}
      </div>
    </main>
  )
}