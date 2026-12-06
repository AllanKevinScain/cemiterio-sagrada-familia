import { useEffect, useRef } from 'react'
import type { FormEvent } from 'react'
import { GRAVE_STATUSES } from '../constants/grave-statuses'
import type { GraveFiltersProps } from '../types/pages/graves-page.type'

const INPUT = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:outline-2 focus:outline-[#7c261f]'
const BUTTON = 'rounded-xl bg-[#7c261f] px-4 py-2.5 font-semibold text-white hover:bg-[#641d18]'

export function GraveFilters({ onFilter }: GraveFiltersProps) {
  const filters = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function handleOutsidePointer(event: PointerEvent) {
      const panel = filters.current
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) {
        panel.open = false
      }
    }

    document.addEventListener('pointerdown', handleOutsidePointer, true)
    return () => document.removeEventListener('pointerdown', handleOutsidePointer, true)
  }, [])

  function handleFilter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    onFilter({
      tithe: String(values.get('tithe') ?? ''),
      cemetery: String(values.get('cemetery') ?? ''),
      deathDate: String(values.get('deathDate') ?? ''),
    })
    if (filters.current) filters.current.open = false
  }

  return (
    <details ref={filters} className="relative">
      <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-xl border border-stone-300 bg-white text-[#7c261f] hover:bg-stone-100 [&::-webkit-details-marker]:hidden">
        <span className="material-icons" aria-hidden="true">filter_list</span>
        <span className="sr-only">Filtros</span>
      </summary>
      <form onSubmit={handleFilter} onReset={() => onFilter({ tithe: '', cemetery: '', deathDate: '' })} className="absolute -right-[3.25rem] top-full z-10 mt-2 w-[min(18rem,calc(100vw-2.5rem))] space-y-3 rounded-xl border border-stone-200 bg-white p-4 text-sm shadow-lg sm:right-0">
        <h2 className="font-bold">Filtros</h2>
        {(['tithe', 'cemetery'] as const).map((field) => (
          <label key={field} className="block">
            <span className="mb-1 block">{field === 'tithe' ? 'Situação do dízimo' : 'Situação do cemitério'}</span>
            <select className={INPUT} name={field} defaultValue="">
              <option value="">Todas</option>
              {Object.entries(GRAVE_STATUSES[field]).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        ))}
        <label className="block">
          <span className="mb-1 block">Data de falecimento</span>
          <input className={INPUT} name="deathDate" type="date" />
        </label>
        <div className="flex justify-end gap-2 border-t border-stone-200 pt-3">
          <button type="reset" className="rounded-xl border border-stone-300 px-3 py-2 font-semibold text-[#7c261f] hover:bg-stone-100">
            Limpar filtro
          </button>
          <button type="submit" className={BUTTON}>Filtrar</button>
        </div>
      </form>
    </details>
  )
}
