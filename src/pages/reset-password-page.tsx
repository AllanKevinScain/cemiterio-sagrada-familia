import { useState } from 'react'
import type { FormEvent } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export function ResetPasswordPage() {
  const [isSaving, setIsSaving] = useState(false)
  const navigate = useNavigate()

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    if (typeof password !== 'string') return
    setIsSaving(true)
    const { error } = await supabase.auth.updateUser({ password })
    setIsSaving(false)
    if (error) {
      toast.error('Não foi possível atualizar a senha. Solicite um novo link se o atual expirou.')
      return
    }
    await supabase.auth.signOut()
    toast.success('Senha atualizada. Entre com a nova senha.')
    navigate('/', { replace: true })
  }

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-bold">Redefinir senha</h1>
      <form className="space-y-4" onSubmit={(event) => void handleReset(event)}>
        <label className="block">Nova senha
          <input className="block w-full rounded-lg border p-2" name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
        <button type="submit" disabled={isSaving} className="rounded-lg bg-[#7c261f] px-4 py-2 text-white">Salvar senha</button>
      </form>
      <Link className="underline" to="/">Voltar ao login</Link>
    </main>
  )
}
