// src/pages/root.tsx
import { Outlet, useRouterState } from '@tanstack/react-router'

import { AuthProvider, useAuth } from '@/stores/AuthContext'
import { LoginForm } from '@/pages/login'

function RootLayoutInner() {
  const { currentUser, loading } = useAuth()
  const router = useRouterState()
  const path = router.location.pathname

  const isPublicRoute =
    path === '/' ||
    path.startsWith('/repair') ||
    path.startsWith('/suachua') ||
    path.startsWith('/about') ||
    path.startsWith('/login')

  if (isPublicRoute) {
    return <Outlet />
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (!currentUser) {
    return (
      <div style={{ padding: 16 }}>
        <h1>My App - Login Required</h1>
        <LoginForm />
      </div>
    )
  }

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>My App</h1>
        <LogoutButton />
      </div>
      <Outlet />
    </div>
  )
}

function LogoutButton() {
  const { logout } = useAuth()

  return (
    <button onClick={logout} style={{ padding: '4px 8px' }}>
      Logout
    </button>
  )
}

export default function Root() {
  return (
    <AuthProvider>
      <RootLayoutInner />
    </AuthProvider>
  )
}
