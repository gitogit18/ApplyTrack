import api, { getCsrfCookie } from './api'
import type {
  Application,
  ApplicationListResponse,
  ApplicationStatus,
  CreateApplicationData,
} from '../types/application'

export const applicationService = {
  async getAll(): Promise<ApplicationListResponse> {
    const response = await api.get('/api/applications', {
      params: { per_page: 100 },
    })
    return response.data
  },

  async create(
    data: CreateApplicationData,
  ): Promise<Application> {
    await getCsrfCookie()

    const response = await api.post('/api/applications', data)
    return response.data.data
  },

  async update(
    id: number,
    data: Partial<CreateApplicationData>,
  ): Promise<Application> {
    await getCsrfCookie()

    const response = await api.patch(
      `/api/applications/${id}`,
      data,
    )
    return response.data.data
  },

  async delete(id: number): Promise<void> {
    await getCsrfCookie()

    await api.delete(`/api/applications/${id}`)
  },

  async getById(id: number): Promise<Application> {
    const response = await api.get(`/api/applications/${id}`)

    return response.data.data
  },

  async updateStatus(
    id: number,
    status: ApplicationStatus,
  ): Promise<Application> {
    await getCsrfCookie()

    const response = await api.patch(
      `/api/applications/${id}`,
      { status },
    )

    return response.data.data
  },
}
