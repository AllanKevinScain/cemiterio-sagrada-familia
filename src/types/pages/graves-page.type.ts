export interface DeceasedPerson {
  name: string
  date: string
}

export interface GravesTableProps {
  records: GraveRecord[]
  onOpen: (record: GraveRecord) => void
}

export interface GravesToolbarProps {
  onAdd: () => void
  onSearch: (query: string) => void
  onFilter: (filters: GraveFilterValues) => void
}

export interface GraveFilterValues {
  tithe: string
  cemetery: string
  deathDate: string
}

export interface GraveFiltersProps {
  onFilter: (filters: GraveFilterValues) => void
}

export interface GraveRecord {
  id?: string
  number: string
  keeper: string
  phone: string
  address: string
  tithe: string
  cemetery: string
  deceased: DeceasedPerson[]
}
