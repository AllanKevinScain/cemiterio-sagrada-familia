import { Link } from 'react-router-dom'
import { BrandMark } from './brand-mark'

const PROFILE_ACCESS = 'Administrador (demonstração): pode consultar, cadastrar, editar e excluir sepulturas.'

export function GravesHeader() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <BrandMark />
        <div className="flex items-center gap-4">
          <span
            className="relative inline-flex h-10 items-center gap-1 rounded-full bg-[#f4ebe5] px-3 text-[#7c261f] focus-visible:outline-2 focus-visible:outline-offset-2"
            role="img"
            aria-label={`Perfil. ${PROFILE_ACCESS}`}
            title={PROFILE_ACCESS}
            tabIndex={0}
          >
            <span className="material-icons" aria-hidden="true">person</span>
            <span className="material-icons !text-base" aria-hidden="true">admin_panel_settings</span>
          </span>
          <Link className="text-sm font-semibold text-[#7c261f] hover:underline" to="/">Sair</Link>
        </div>
      </div>
    </header>
  )
}
