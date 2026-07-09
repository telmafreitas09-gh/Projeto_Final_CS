import { describe, expect, it } from 'vitest'
import { canUseMensalistaPayment, getMensalistaSaldoRestante } from '@/lib/mensalistas'
import type { Mensalista, User } from '@/lib/types'

describe('mensalistas helpers', () => {
  it('permite pagamento mensalista apenas para mensalistas cadastrados', () => {
    const user: User = {
      nome: 'Ana',
      role: 'mensalista',
      email: 'ana@email.com',
      mensalistaId: 'm1',
    }

    const mensalistas: Mensalista[] = [
      {
        id: 'm1',
        nome: 'Ana',
        cpf: '123',
        email: 'ana@email.com',
        telefone: '999',
        taxaMensal: 50,
        valorAntecipado: 10,
        status: 'ativo',
        registroStatus: 'confirmado',
        criadoEm: new Date(),
        totalGasto: 0,
      },
    ]

    expect(canUseMensalistaPayment(user, mensalistas)).toBe(true)

    const userSemCadastro: User = {
      nome: 'Bruno',
      role: 'mensalista',
      email: 'bruno@email.com',
      mensalistaId: 'm2',
    }

    expect(canUseMensalistaPayment(userSemCadastro, mensalistas)).toBe(false)
  })

  it('calcula o saldo restante descontando o gasto já registrado', () => {
    const mensalista: Mensalista = {
      id: 'm1',
      nome: 'Ana',
      cpf: '123',
      email: 'ana@email.com',
      telefone: '999',
      taxaMensal: 80,
      valorAntecipado: 25,
      status: 'ativo',
      registroStatus: 'confirmado',
      criadoEm: new Date(),
      totalGasto: 20,
    }

    expect(getMensalistaSaldoRestante(mensalista)).toBe(35)
  })
})
