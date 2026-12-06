import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/login-page'
import { GravesPage } from './pages/graves-page'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<LoginPage />} />
        <Route path="/sepulturas" element={<GravesPage />} />
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
    </BrowserRouter>
  )
}

export default AppRouter
