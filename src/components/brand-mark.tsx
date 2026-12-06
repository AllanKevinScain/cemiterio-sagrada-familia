import { Cross } from 'lucide-react'

export function BrandMark() {
  return <div className="flex items-center gap-3" aria-label="Paróquia Sagrada Família"><div className="relative grid size-12 place-items-center overflow-hidden rounded-2xl bg-[#7c261f] text-white shadow-lg shadow-[#7c261f]/20"><div className="absolute inset-x-0 bottom-0 h-4 bg-[#c9984b]" /><Cross className="relative size-6" strokeWidth={1.8} /></div><div><p className="text-sm font-bold tracking-tight text-[#2e2724]">Sagrada Família</p><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8c807a]">Três Coroas · RS</p></div></div>
}
