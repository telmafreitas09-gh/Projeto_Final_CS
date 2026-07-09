import { describe, expect, it } from 'vitest'
import { mensalistasIniciais } from '@/lib/mock-data'

describe('auth de mensalistas', () => {
  it('não inclui a conta demo de mensalista no estado inicial', () => {
    expect(mensalistasIniciais.some((mensalista) => mensalista.email === 'mensalista.demo@cantinho.com')).toBe(false)
  })
})
