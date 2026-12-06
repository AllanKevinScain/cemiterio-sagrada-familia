import toast from 'react-hot-toast'
import { BrandMark } from './brand-mark'
import { supabase } from '../lib/supabase'
import type { GravesProfileProps } from '../types/profile.type'

export function GravesHeader({ profile }: GravesProfileProps) {
  const roleLabel = profile.role === 'admin' ? 'Administrador' : 'Secretaria'
  const profileAccess = `${profile.full_name} · ${roleLabel}. Pode consultar, cadastrar, editar e arquivar sepulturas.`

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut()
    if (error) toast.error('Não foi possível encerrar a sessão.')
  }
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <BrandMark />
        <div className="flex items-center gap-4">
          <span
            className="relative inline-flex h-10 items-center gap-1 rounded-full bg-[#f4ebe5] px-3 text-[#7c261f] focus-visible:outline-2 focus-visible:outline-offset-2"
            role="img"
            aria-label={`Perfil. ${profileAccess}`}
            title={profileAccess}
            tabIndex={0}
          >
            <span className="material-icons" aria-hidden="true">person</span>
            <span className="material-icons !text-base" aria-hidden="true">
              {profile.role === 'admin' ? 'admin_panel_settings' : 'badge'}
            </span>
          </span>
          <button type="button" className="text-sm font-semibold text-[#7c261f] hover:underline" onClick={() => void handleSignOut()}>Sair</button>
        </div>
      </div>
    </header>
  )
}
