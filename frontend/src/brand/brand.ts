import { ChartNoAxesCombined, FileUp, Orbit, type LucideIcon } from 'lucide-react'
import type { User } from '../shared/auth/types'

type RoleProfile = {
  label: string
  summary: string
  email: string
  links: Array<{ to: string; label: string; icon: LucideIcon }>
}

const links = [
  { to: '/pipeline', label: 'Pipeline', icon: Orbit },
  { to: '/dashboard', label: 'Resultados', icon: ChartNoAxesCombined },
  { to: '/import', label: 'Importar', icon: FileUp },
]

export const brand = {
  name: 'Nexo CRM',
  headline: 'Mira qué se cierra, cuándo y por cuánto',
  description:
    'Mueve una oportunidad y el pronóstico cambia contigo. Hecho para equipos de ventas que trabajan con fechas reales.',
}

export const roles: Record<User['role'], RoleProfile> = {
  User: {
    label: 'Vendedor',
    summary: 'Gestiona solo sus oportunidades',
    email: 'user@demo.com',
    links,
  },
  Approver: {
    label: 'Gerente comercial',
    summary: 'Ve a todo el equipo e importa para cualquier vendedor',
    email: 'approver@demo.com',
    links,
  },
  Admin: {
    label: 'Administrador',
    summary: 'Mismo acceso que el gerente',
    email: 'admin@demo.com',
    links,
  },
}
