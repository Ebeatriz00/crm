import { useQuery } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { Stage } from '../opportunities/types'

export type Dashboard = {
  openPipeline: number
  weightedForecast: number
  winRate: number
  openCount: number
  stages: Array<{ stage: Stage; count: number; amount: number }>
  months: Array<{ month: string; won: number; lost: number }>
}

export const useDashboard = () =>
  useQuery({ queryKey: ['dashboard'], queryFn: () => http<Dashboard>('/api/dashboard') })
