import type { Mensalista, User } from '@/lib/types'

export function canUseMensalistaPayment(user: User | null, mensalistas: Mensalista[]) {
  if (!user || user.role !== 'mensalista') return false
  if (!user.mensalistaId) return false
  return mensalistas.some((mensalista) => mensalista.id === user.mensalistaId && mensalista.status === 'ativo')
}

export function getMensalistaSaldoRestante(mensalista: Mensalista) {
  const valorAntecipado = mensalista.valorAntecipado ?? 0
  const saldoDisponivel = mensalista.taxaMensal - valorAntecipado - mensalista.totalGasto
  return Math.max(saldoDisponivel, 0)
}
