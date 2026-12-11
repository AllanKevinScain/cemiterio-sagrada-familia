import { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AccessLoading } from './components/access-loading'
import { supabase } from './lib/supabase'
import { LoginPage } from './pages/login-page'
import { GravesAccess } from './pages/graves-access'
import { ResetPasswordPage } from './pages/reset-password-page'

function AppRouter() {
  const [userId, setUserId] = useState<string | null>()

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const login = userId ? <Navigate to="/graves" replace /> : <LoginPage />
  const graves = userId ? <GravesAccess key={userId} userId={userId} /> : <Navigate to="/" replace />

  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={userId === undefined ? <AccessLoading /> : login} />
        <Route path="/graves" element={userId === undefined ? <AccessLoading /> : graves} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
    </BrowserRouter>
  )
}

export default AppRouter
