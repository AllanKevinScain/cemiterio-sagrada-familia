export const GRAVE_STATUSES = {
  tithe: { up_to_date: 'Em dia', overdue: 'Atrasado' },
  cemetery: { active: 'Ativa', inactive: 'Inativa' },
}

export function getStatusLabel(field: keyof typeof GRAVE_STATUSES, value: string) {
  return Object.entries(GRAVE_STATUSES[field]).find(([key]) => key === value)?.[1] ?? value
}
