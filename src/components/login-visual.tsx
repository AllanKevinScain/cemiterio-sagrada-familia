import { Building2, MapPin, TreePine } from 'lucide-react'
import cemiterioImage from '../assets/cemiterio.png'

export function LoginVisual() {
  return (
    <aside className="relative hidden overflow-hidden bg-[#6f211d] p-12 text-white lg:flex lg:w-[46%] lg:flex-col">
      <div className="mb-8 flex items-center gap-3 text-[#f4d99b]">
        <div className="grid size-10 place-items-center rounded-xl border border-[#f4d99b]/40 bg-white/10">
          <Building2 className="size-5" />
        </div>
        <span className="text-sm font-semibold tracking-wide">Diocese de Novo Hamburgo</span>
      </div>
      <div className="my-auto max-w-md">
        <div className="mb-4 flex items-center gap-2 text-[#f4d99b]">
          <TreePine className="size-5" />
          <p className="text-sm font-medium uppercase tracking-[0.22em]">Cemitério Católico</p>
        </div>
        <img
          src={cemiterioImage}
          alt="Sepulturas decoradas com flores"
          className="h-auto max-h-[55vh] w-full rounded-2xl object-cover object-center"
        />
        <p className="mt-6 max-w-sm text-base leading-7 text-white/70">
          Gerencie as informações das sepulturas com organização e segurança.
        </p>
      </div>
      <div className="mt-8 flex items-center gap-2 text-sm text-white/70">
        <MapPin className="size-4 text-[#f4d99b]" />
        <span>Paróquia Sagrada Família · Três Coroas, RS</span>
      </div>
    </aside>
  )
}
