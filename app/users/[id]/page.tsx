interface PageProps {
  params: Promise<{ id: string }>
}

export default async function UserPage({ params }: PageProps) {
  const { id } = await params

  const res = await fetch(`http://localhost:3000/api/users/${id}`, { cache: 'no-store' })
  
  if (!res.ok) {
    return <h1>User Not Found</h1>
  }

  const user = await res.json()

  return (
    <main style={{ padding: '20px' }}>
      <h1>User Profile</h1>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </main>
  )
}