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
}

export interface GraveRecord {
  number: string
  keeper: string
  phone: string
  address: string
  tithe: string
  cemetery: string
  deceased: DeceasedPerson[]
}
