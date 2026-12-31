import { useMutation, useQueryClient } from '@tanstack/react-query'
import { applicationService } from '../services/application.service'
import type { CreateApplicationData } from '../types/application'
import { APPLICATIONS_QUERY_KEY } from './useApplications'

export function useCreateApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateApplicationData) =>
      applicationService.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_QUERY_KEY,
      })
    },
  })
}