import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { listGraves } from '../lib/graves'
import type { GraveFilterValues, GraveRecord } from '../types/pages/graves-page.type'

export function useGraves() {
  const [records, setRecords] = useState<GraveRecord[]>()
  const [failed, setFailed] = useState(false)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<GraveFilterValues>({ tithe: '', cemetery: '', deathDate: '' })
  const reload = useCallback(async () => {
    try {
      setRecords(await listGraves())
      setFailed(false)
    } catch {
      setFailed(true)
      toast.error('Não foi possível carregar as sepulturas.')
    }
  }, [])

  useEffect(() => { void reload() }, [reload])
  const query = search.trim().toLocaleLowerCase('pt-BR')
  const visibleRecords = records?.filter((record) => {
    const names = [record.number, record.keeper, ...record.deceased.map((person) => person.name)]
    return names.some((name) => name.toLocaleLowerCase('pt-BR').includes(query))
      && (!filters.tithe || record.tithe === filters.tithe)
      && (!filters.cemetery || record.cemetery === filters.cemetery)
      && (!filters.deathDate || record.deceased.some((person) => person.date === filters.deathDate))
  })
  return { records: visibleRecords, failed, reload, setSearch, setFilters }
}
