import type { Application } from './application'

export interface DashboardSummary {
  total_applications: number
  in_progress: number
  offers: number
  rejected: number
}

export interface DashboardData {
  summary: DashboardSummary
  application_breakdown: {
    Applied: number
    Assessment: number
    Interview: number
    Offer: number
    Rejected: number
  }
  upcoming_schedules: {
    id: number
    application_id: number
    company_name: string
    position: string
    title: string
    type: string
    scheduled_at: string
  }[]
  recent_applications: Application[]
}

export interface DashboardResponse {
  status: string
  data: DashboardData
}
