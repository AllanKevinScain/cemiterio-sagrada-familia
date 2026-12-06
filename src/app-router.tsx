import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/login-page'
import { GravesAccess } from './pages/graves-access'
import { ResetPasswordPage } from './pages/reset-password-page'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<LoginPage />} />
        <Route path="/graves" element={<GravesAccess />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
    </BrowserRouter>
  )
}

export default AppRouter
