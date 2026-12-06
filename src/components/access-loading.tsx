import { Cross } from 'lucide-react'

export function AccessLoading() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f9f7f5]">
      <div role="status">
        <span className="sr-only">Verificando acesso…</span>
        <div aria-hidden="true" className="relative grid size-24 place-items-center overflow-hidden rounded-[1.75rem] bg-[#7c261f] text-white shadow-lg shadow-[#7c261f]/20">
          <div className="brand-liquid absolute inset-0 bg-[#c9984b]" />
          <Cross className="relative size-12" strokeWidth={1.8} />
        </div>
      </div>
    </main>
  )
}
