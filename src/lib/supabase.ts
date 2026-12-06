import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const REMEMBER_KEY = 'cemetery-remember-session'

function sessionStorageForLogin() {
  return localStorage.getItem(REMEMBER_KEY) === 'true' ? localStorage : sessionStorage
}

export function rememberSession(remember: boolean) {
  localStorage.setItem(REMEMBER_KEY, String(remember))
}

export const supabase = createClient(url, key, {
  auth: {
    storage: {
      getItem: (name) => sessionStorageForLogin().getItem(name),
      setItem: (name, value) => {
        localStorage.removeItem(name)
        sessionStorage.removeItem(name)
        sessionStorageForLogin().setItem(name, value)
      },
      removeItem: (name) => {
        localStorage.removeItem(name)
        sessionStorage.removeItem(name)
      },
    },
  },
})
