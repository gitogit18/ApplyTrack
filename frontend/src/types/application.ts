export type ApplicationStatus =
  | 'Applied'
  | 'Assessment'
  | 'Interview'
  | 'Offer'
  | 'Rejected'

export type ApplicationCardColor =
  | 'butter'
  | 'peach'
  | 'mint'
  | 'lavender'
  | 'sky'
  | 'rose'

export interface Application {
  id: number
  company_name: string
  position: string
  status: ApplicationStatus
  card_color: ApplicationCardColor
  job_type: string | null
  location: string | null
  job_url: string | null
  applied_at: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface ApplicationListResponse {
  status: string
  data: Application[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface CreateApplicationData {
  company_name: string
  position: string
  status: ApplicationStatus
  job_type?: string
  location?: string
  job_url?: string
  applied_at?: string
  notes?: string
}


