import { useRef, useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import 'material-icons/iconfont/material-icons.css'
import { GravesHeader } from '../components/graves-header'
import { GravesToolbar } from '../components/graves-toolbar'
import { GravesTable } from '../components/graves-table'
import { GRAVE_STATUSES } from '../constants/grave-statuses'
import { useGraves } from '../hooks/use-graves'
import { archiveGrave, saveGrave } from '../lib/graves'
import type { GraveRecord } from '../types/pages/graves-page.type'
import type { GravesProfileProps } from '../types/profile.type'

const INPUT = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:outline-2 focus:outline-[#7c261f]'
const BUTTON = 'rounded-xl bg-[#7c261f] px-4 py-2.5 font-semibold text-white hover:bg-[#641d18]'
const EMPTY_GRAVE: GraveRecord = {
  number: '', keeper: '', phone: '', address: '', tithe: '', cemetery: '',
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
      <dialog ref={dialog} aria-labelledby="grave-title" className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl backdrop:bg-stone-950/50 sm:p-8">
        <h2 id="grave-title" className="mb-5 text-2xl font-bold">
          {selected ? `Sepultura ${selected.number}` : 'Nova sepultura'}
        </h2>
        <form className="space-y-5" onSubmit={(event) => void handleSubmit(handleChange)(event)} hidden={isConfirmingDelete}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Número da sepultura<input className={INPUT} required {...register('number')} /></label>
            <label>Responsável pela sepultura<input className={INPUT} required {...register('keeper')} /></label>
            <label>Telefone<input className={INPUT} type="tel" required {...register('phone')} /></label>
            <label>Endereço<input className={INPUT} required {...register('address')} /></label>
            {(['tithe', 'cemetery'] as const).map((field) => (
              <label key={field}>{field === 'tithe' ? 'Situação do dízimo' : 'Situação do cemitério'}
                <select className={INPUT} required {...register(field)}>
                  <option value="">Selecione</option>
                  {Object.entries(GRAVE_STATUSES[field]).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
            ))}
          </div>
          {fields.map((field, index) => (
            <fieldset key={field.id} className="grid gap-3 rounded-xl border border-stone-200 p-4 sm:grid-cols-2">
              <legend className="px-2 font-semibold">Falecido {index + 1}</legend>
              <label>Nome do falecido<input className={INPUT} required {...register(`deceased.${index}.name`)} /></label>
              <label>Data de falecimento<input className={INPUT} type="date" required {...register(`deceased.${index}.date`)} /></label>
              {fields.length > 1 && <button type="button" className="justify-self-start text-sm text-[#7c261f]" onClick={() => remove(index)}>Remover falecido</button>}
            </fieldset>
          ))}
          <button type="button" className="inline-flex items-center gap-1 font-semibold text-[#7c261f]" onClick={() => append({ name: '', date: '' })}>
            <span className="material-icons" aria-hidden="true">add</span> Adicionar falecido
          </button>
          <div className="flex justify-end gap-4 border-t border-stone-200 pt-4">
            <button type="button" onClick={() => dialog.current?.close()}>Cancelar</button>
            {selected && (
              <button type="button" className="mr-auto font-semibold text-red-700" onClick={() => setIsConfirmingDelete(true)}>
                Arquivar
              </button>
            )}
            <button className={BUTTON} type="submit" disabled={isSaving}>{selected ? 'Salvar alterações' : 'Cadastrar sepultura'}</button>
          </div>
        </form>
        {isConfirmingDelete && (
          <div className="space-y-4">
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
