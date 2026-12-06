import { GraveFilters } from './grave-filters'
import type { GravesToolbarProps } from '../types/pages/graves-page.type'

export function GravesToolbar({ onAdd, onSearch, onFilter }: GravesToolbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sepulturas</h1>
        <p className="mt-1 text-sm text-stone-600">Cemitério Católico de Três Coroas</p>
      </div>
      <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 focus-within:ring-2 focus-within:ring-[#7c261f] sm:w-56">
          <span className="material-icons text-stone-500" aria-hidden="true">search</span>
          <span className="sr-only">Buscar sepulturas</span>
          <input className="w-full min-w-0 text-sm outline-none" type="search" placeholder="Buscar sepulturas" onChange={(event) => onSearch(event.target.value)} />
        </label>
        <GraveFilters onFilter={onFilter} />
        <button
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#7c261f] text-white hover:bg-[#641d18]"
          type="button"
          aria-label="Nova sepultura"
          onClick={onAdd}
        >
          <span className="material-icons" aria-hidden="true">add</span>
        </button>
      </div>
    </div>
  )
}
