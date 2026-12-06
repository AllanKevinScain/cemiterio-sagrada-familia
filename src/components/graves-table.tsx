import type { GravesTableProps } from '../types/pages/graves-page.type'
import { getStatusLabel } from '../constants/grave-statuses'

export function GravesTable({ records, onOpen }: GravesTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm md:min-w-[840px] [&_td]:px-4 [&_td]:py-4 [&_th]:px-4 [&_th]:py-3">
        <caption className="sr-only">Registros de sepulturas</caption>
        <thead className="bg-[#f4ebe5] text-stone-800">
          <tr>
            <th scope="col">Número</th>
            <th scope="col">Responsável</th>
            {['Telefone', 'Endereço', 'Dízimo', 'Cemitério', 'Falecidos'].map((title) => (
              <th key={title} scope="col" className="hidden md:table-cell">{title}</th>
            ))}
            <th scope="col"><span className="sr-only">Ações</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-200">
          {records.map((record) => (
            <tr key={record.number}>
              <th scope="row" className="font-bold text-[#7c261f]">{record.number}</th>
              <td className="whitespace-normal [overflow-wrap:anywhere]">{record.keeper}</td>
              <td className="hidden md:table-cell">{record.phone}</td>
              <td className="hidden md:table-cell">{record.address}</td>
              <td className="hidden md:table-cell">{getStatusLabel('tithe', record.tithe)}</td>
              <td className="hidden md:table-cell">{getStatusLabel('cemetery', record.cemetery)}</td>
              <td className="hidden md:table-cell"><ul>{record.deceased.map((person, index) => (
                <li key={index}>{person.name} · <time dateTime={person.date}>{person.date.split('-').reverse().join('/')}</time></li>
              ))}</ul></td>
              <td className="text-right">
                <button
                  type="button"
                  className="inline-grid size-10 place-items-center rounded-lg text-[#7c261f] hover:bg-[#f4ebe5]"
                  aria-label={`Abrir cadastro da sepultura ${record.number}`}
                  onClick={() => onOpen(record)}
                >
                  <span className="material-icons" aria-hidden="true">arrow_forward</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
