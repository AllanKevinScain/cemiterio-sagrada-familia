import { useRef, useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import 'material-icons/iconfont/material-icons.css'
import { GravesHeader } from '../components/graves-header'
import { GravesToolbar } from '../components/graves-toolbar'
import { GravesTable } from '../components/graves-table'
import { GraveFields } from '../components/grave-fields'
import { RequiredMark } from '../components/required-mark'
import { useGraves } from '../hooks/use-graves'
import { archiveGrave, saveGrave } from '../lib/graves'
import type { GraveRecord } from '../types/pages/graves-page.type'
import type { GravesProfileProps } from '../types/profile.type'

const INPUT = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:outline-2 focus:outline-[#7c261f]'
const BUTTON = 'rounded-xl bg-[#7c261f] px-4 py-2.5 font-semibold text-white hover:bg-[#641d18]'
const EMPTY_GRAVE: GraveRecord = {
  number: '', keeper: '', phone: '', address: '', tithe: '', cemetery: '',
  spaceType: '', titheNotes: '', cemeteryNotes: '', generalNotes: '',
  deceased: [{ name: '', date: '' }],
}

export function GravesPage({ profile }: GravesProfileProps) {
  const { records, failed, reload, setSearch, setFilters } = useGraves()
  const [selected, setSelected] = useState<GraveRecord>()
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const { control, register, reset, handleSubmit } = useForm<GraveRecord>({ defaultValues: EMPTY_GRAVE })
  const { fields, append, remove } = useFieldArray({ control, name: 'deceased' })

  function handleOpen(record?: GraveRecord) {
    setSelected(record)
    setIsConfirmingDelete(false)
    reset(record ?? EMPTY_GRAVE)
    dialog.current?.showModal()
  }

  async function handleChange(record?: GraveRecord) {
    if (isSaving || (!record && !selected?.id)) return
    setIsSaving(true)
    try {
      const { error } = record ? await saveGrave(selected?.id ?? null, record) : await archiveGrave(selected?.id ?? '')
      if (error) {
        toast.error(error.code === '23505' ? 'Este número de sepultura já está cadastrado.' : 'Não foi possível salvar a operação.')
        return
      }
      dialog.current?.close()
      toast.success(record ? 'Cadastro salvo.' : 'Sepultura arquivada.')
      await reload()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f9f7f5] text-stone-900">
      <GravesHeader profile={profile} />
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <GravesToolbar onAdd={() => handleOpen()} onSearch={setSearch} onFilter={setFilters} />
        {failed && <button type="button" onClick={() => void reload()}>Tentar carregar novamente</button>}
        {!records && !failed && <p role="status">Carregando sepulturas…</p>}
        {records?.length === 0 && <p role="status">Nenhuma sepultura encontrada.</p>}
        {records && records.length > 0 && <GravesTable records={records} onOpen={handleOpen} />}
      </main>
      <dialog ref={dialog} aria-labelledby="grave-title" className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl backdrop:bg-stone-950/50 open:flex">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-stone-200 px-6 py-4 sm:px-8">
          <h2 id="grave-title" className="text-2xl font-bold">
            {selected ? `Sepultura ${selected.number}` : 'Nova sepultura'}
          </h2>
          <button
            type="button"
            aria-label="Fechar cadastro"
            disabled={isSaving}
            onClick={() => dialog.current?.close()}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4ebe5] text-[#7c261f] shadow-sm hover:bg-stone-200 disabled:opacity-60"
          >
            <span className="material-icons" aria-hidden="true">close</span>
          </button>
        </header>
        <form id="grave-form" className="min-h-0 space-y-5 overflow-y-auto overscroll-contain px-6 py-5 sm:px-8" onSubmit={(event) => void handleSubmit(handleChange)(event)} hidden={isConfirmingDelete}>
          <GraveFields register={register} />
          {fields.map((field, index) => (
            <fieldset key={field.id} className="grid gap-3 rounded-xl border border-stone-200 p-4 sm:grid-cols-2">
              <legend className="px-2 font-semibold">Falecido {index + 1}</legend>
              <label>Nome do falecido<RequiredMark /><input className={INPUT} required {...register(`deceased.${index}.name`)} /></label>
              <label>Data de falecimento<RequiredMark /><input className={INPUT} type="date" required {...register(`deceased.${index}.date`)} /></label>
              {fields.length > 1 && <button type="button" className="justify-self-start text-sm text-[#7c261f]" onClick={() => remove(index)}>Remover falecido</button>}
            </fieldset>
          ))}
          <button type="button" className="inline-flex items-center gap-1 font-semibold text-[#7c261f]" onClick={() => append({ name: '', date: '' })}>
            <span className="material-icons" aria-hidden="true">add</span> Adicionar falecido
          </button>
          <label className="block">Observações gerais
            <textarea className={INPUT} rows={3} {...register('generalNotes')} />
          </label>
        </form>
        {!isConfirmingDelete && (
          <footer className="flex shrink-0 flex-wrap justify-end gap-4 border-t border-stone-200 px-6 py-4 sm:px-8">
            <button type="button" onClick={() => dialog.current?.close()}>Cancelar</button>
            {selected && (
              <button type="button" className="mr-auto font-semibold text-red-700" onClick={() => setIsConfirmingDelete(true)}>
                Arquivar
              </button>
            )}
            <button className={BUTTON} form="grave-form" type="submit" disabled={isSaving}>{selected ? 'Salvar alterações' : 'Cadastrar sepultura'}</button>
          </footer>
        )}
        {isConfirmingDelete && (
          <div className="min-h-0 space-y-4 overflow-y-auto px-6 py-5 sm:px-8">
            <p role="alert">Confirma o arquivamento da sepultura {selected?.number}?</p>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => setIsConfirmingDelete(false)}>Voltar</button>
              <button type="button" className={BUTTON} disabled={isSaving} onClick={() => void handleChange()}>Confirmar arquivamento</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
