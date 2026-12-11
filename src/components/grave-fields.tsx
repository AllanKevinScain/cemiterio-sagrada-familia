import type { GraveFieldsProps } from '../types/pages/graves-page.type'
import { GRAVE_STATUSES } from '../constants/grave-statuses'
import { RequiredMark } from './required-mark'

const INPUT = 'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:outline-2 focus:outline-[#7c261f]'

export function GraveFields({ register }: GraveFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>Número da sepultura<RequiredMark /><input className={INPUT} required {...register('number')} /></label>
      <label>Responsável pela sepultura<RequiredMark /><input className={INPUT} required {...register('keeper')} /></label>
      <label>Telefone<RequiredMark /><input className={INPUT} type="tel" required {...register('phone')} /></label>
      <label>Endereço<RequiredMark /><input className={INPUT} required {...register('address')} /></label>
      <label className="sm:col-span-2">Situação do dízimo<RequiredMark />
        <select className={INPUT} required {...register('tithe')}>
          <option value="">Selecione</option>
          {Object.entries(GRAVE_STATUSES.tithe).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="sm:col-span-2">Observação do dízimo
        <textarea className={INPUT} rows={2} {...register('titheNotes')} />
      </label>
      <label>Situação do cemitério<RequiredMark />
        <select className={INPUT} required {...register('cemetery')}>
          <option value="">Selecione</option>
          {Object.entries(GRAVE_STATUSES.cemetery).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label>Tipo de vaga no cemitério<RequiredMark />
        <select className={INPUT} required {...register('spaceType')}>
          <option value="">Selecione</option>
          <option value="grave">Sepultura</option>
          <option value="niche">Gaveta</option>
        </select>
      </label>
      <label className="sm:col-span-2">Observação do cemitério
        <textarea className={INPUT} rows={2} {...register('cemeteryNotes')} />
      </label>
    </div>
  )
}
