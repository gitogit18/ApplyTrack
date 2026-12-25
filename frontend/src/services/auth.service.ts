import api, { getCsrfCookie } from './api'
import type {
  User,
  LoginCredentials,
  RegisterData,
} from '../types/auth'

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    await getCsrfCookie()

    await api.post('/api/login', credentials)

    return this.getUser()
  },

  async register(data: RegisterData): Promise<User> {
    await getCsrfCookie()

    await api.post('/api/register', data)

    return this.getUser()
  },

  async logout(): Promise<void> {
    await api.post('/api/logout')
  },

  async getUser(): Promise<User> {
    const response = await api.get('/api/user')

    return response.data.data ?? response.data.user ?? response.data
  },
}