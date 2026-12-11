import { supabase } from './supabase'
import type { GraveRecord } from '../types/pages/graves-page.type'

export async function listGraves() {
  const { data, error } = await supabase.from('graves')
    .select('id, grave_number, responsible_name, phone, address, tithe_status, cemetery_status, space_type, tithe_notes, cemetery_notes, general_notes, deceased_people(full_name, date_of_death)')
    .is('archived_at', null)
    .order('grave_number')

  if (error) throw error
  return data.map((row): GraveRecord => ({
    id: row.id,
    number: row.grave_number,
    keeper: row.responsible_name,
    phone: row.phone,
    address: row.address,
    tithe: row.tithe_status,
    cemetery: row.cemetery_status,
    spaceType: row.space_type ?? '',
    titheNotes: row.tithe_notes ?? '',
    cemeteryNotes: row.cemetery_notes ?? '',
    generalNotes: row.general_notes ?? '',
    deceased: row.deceased_people.map((person) => ({ name: person.full_name, date: person.date_of_death })),
  }))
}

export async function saveGrave(id: string | null, record: GraveRecord) {
  return supabase.rpc('save_grave', {
    grave_id: id,
    grave_data: {
      grave_number: record.number,
      responsible_name: record.keeper,
      phone: record.phone,
      address: record.address,
      tithe_status: record.tithe,
      cemetery_status: record.cemetery,
      space_type: record.spaceType,
      tithe_notes: record.titheNotes,
      cemetery_notes: record.cemeteryNotes,
      general_notes: record.generalNotes,
    },
    people: record.deceased.map((person) => ({ full_name: person.name, date_of_death: person.date })),
  })
}

export async function archiveGrave(id: string) {
  const timestamp = new Date().toISOString()
  return supabase.from('graves').update({ archived_at: timestamp, updated_at: timestamp })
    .eq('id', id).is('archived_at', null).select('id').single()
}
