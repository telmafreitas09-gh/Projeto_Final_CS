import type { Mensalista } from '@/lib/types'

export const ADMIN_CREDENTIALS = {
  email: 'admin@cantinho.com',
  password: 'admin123',
} as const

export function validateAdminLogin(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === ADMIN_CREDENTIALS.email &&
    password === ADMIN_CREDENTIALS.password
  )
}

export function findMensalistaForLogin(
  email: string,
  password: string,
  mensalistas: Mensalista[]
): Mensalista | null {
  const mensalista = mensalistas.find(
    (m) => m.email.trim().toLowerCase() === email.trim().toLowerCase()
  )

  if (!mensalista) return null

  if (mensalista.senha && password !== mensalista.senha) return null
  if (!mensalista.senha && password !== mensalista.cpf.replace(/\D/g, '').slice(-6)) return null

  return mensalista
}
