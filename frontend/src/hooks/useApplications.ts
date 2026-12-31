import { useQuery } from '@tanstack/react-query'
import { applicationService } from '../services/application.service'

export const APPLICATIONS_QUERY_KEY = ['applications']

export function useApplications() {
  return useQuery({
    queryKey: APPLICATIONS_QUERY_KEY,
    queryFn: () => applicationService.getAll(),
  })
}