'use client'

export default function UserCard({ user, onDelete }) {
  // Model (M): Received via props: user.id, user.name, user.role

  // Controller (C): Event handler to trigger deletion
  async function handleDelete() {
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        onDelete(user.id) // Notify parent state to remove user
      } else {
        console.error('Failed to delete user')
      }
    } catch (err) {
      console.error(err)
    }
  }

  // View (V): The JSX layout returned
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
      <h3>{user.name}</h3>
      <p>Role: {user.role}</p>
      <button onClick={handleDelete} style={{ color: 'red', cursor: 'pointer' }}>
        Delete User
      </button>
    </div>
  )
}