import type { GraveRecord } from '../types/pages/graves-page.type'

export const GRAVE_EXAMPLES: GraveRecord[] = [
  { number: '001', keeper: 'Helena Martins', phone: '(51) 00000-0101', address: 'Rua Exemplo, 10', tithe: 'Em dia', cemetery: 'Em dia', deceased: [{ name: 'Alberto Martins', date: '2021-04-12' }] },
  { number: '002', keeper: 'Paulo Ribeiro', phone: '(51) 00000-0102', address: 'Rua Exemplo, 20', tithe: 'Pendente', cemetery: 'Em dia', deceased: [{ name: 'Lúcia Ribeiro', date: '2022-08-21' }] },
  { number: '003', keeper: 'Clara Almeida', phone: '(51) 00000-0103', address: 'Rua Exemplo, 30', tithe: 'Em dia', cemetery: 'Pendente', deceased: [{ name: 'Miguel Almeida', date: '2020-02-09' }] },
  { number: '004', keeper: 'Rosa Duarte', phone: '(51) 00000-0104', address: 'Rua Exemplo, 40', tithe: 'Não informado', cemetery: 'Em dia', deceased: [{ name: 'Ana Duarte', date: '2023-11-05' }] },
]
