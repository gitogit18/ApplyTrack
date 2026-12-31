import api from './api'
import type { DashboardResponse } from '../types/dashboard'

export const dashboardService = {
  async getDashboard(): Promise<DashboardResponse> {
    const response = await api.get('/api/dashboard')
    return response.data
  },
}
