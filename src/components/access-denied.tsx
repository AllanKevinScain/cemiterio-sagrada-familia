import { useState } from 'react'
import toast from 'react-hot-toast'
import 'material-icons/iconfont/material-icons.css'
import { supabase } from '../lib/supabase'
import type { AccessDeniedProps } from '../types/components/access-denied.type'
import { BrandMark } from './brand-mark'

export function AccessDenied({ verificationFailed }: AccessDeniedProps) {
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    const { error } = await supabase.auth.signOut()
    if (error) {
      setIsSigningOut(false)
      toast.error('Não foi possível encerrar a sessão. Tente novamente.')
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-[#f9f7f5] px-5 py-10">
      <section aria-labelledby="access-title" className="w-full max-w-md overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5">
        <div className="border-b border-stone-100 px-6 py-5 sm:px-8"><BrandMark /></div>
        <div className="flex flex-col items-center px-6 py-9 text-center sm:px-8">
          <div aria-hidden="true" className="relative mb-6 grid size-24 place-items-center rounded-full bg-[#f4ebe5] text-[#7c261f]">
            <span className="material-icons !text-5xl">person</span>
            <span className="absolute -right-1 bottom-0 grid size-9 place-items-center rounded-full bg-[#7c261f] text-white ring-4 ring-white">
              <span className="material-icons !text-base">lock</span>
            </span>
          </div>
          <h1 id="access-title" className="text-2xl font-bold tracking-tight text-stone-900">
            {verificationFailed ? 'Não foi possível verificar o acesso' : 'Acesso restrito'}
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone-600" role="alert">
            {verificationFailed
              ? 'Tente entrar novamente. Se o problema continuar, fale com a administração da paróquia.'
              : 'Sua conta precisa de um perfil ativo. Peça à administração da paróquia para liberar seu acesso à gestão do cemitério.'}
          </p>
          <button type="button" disabled={isSigningOut} onClick={() => void handleSignOut()} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7c261f] px-4 py-3 font-semibold text-white hover:bg-[#641d18] disabled:opacity-60">
            <span className="material-icons !text-lg" aria-hidden="true">arrow_back</span>
            {isSigningOut ? 'Saindo…' : 'Voltar ao login'}
          </button>
        </div>
      </section>
    </main>
  )
}
