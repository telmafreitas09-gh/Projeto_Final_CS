import { describe, expect, it } from 'vitest'
import { getPostLoginRoute } from '@/lib/routes'

describe('getPostLoginRoute', () => {
  it('retorna a rota inicial correta para cada papel', () => {
    expect(getPostLoginRoute('guest')).toBe('/cardapio')
    expect(getPostLoginRoute('mensalista')).toBe('/minhas-despesas')
    expect(getPostLoginRoute('admin')).toBe('/pratos')
  })

  it('usa a tela de login como fallback para papéis inválidos', () => {
    expect(getPostLoginRoute('unknown' as never)).toBe('/login')
  })
})
