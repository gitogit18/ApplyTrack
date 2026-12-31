import { useMutation, useQueryClient } from '@tanstack/react-query'
import { applicationService } from '../services/application.service'
import type { CreateApplicationData } from '../types/application'
import { APPLICATIONS_QUERY_KEY } from './useApplications'

interface UpdateApplicationVariables {
  id: number
  data: Partial<CreateApplicationData>
}

export function useUpdateApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: UpdateApplicationVariables) =>
      applicationService.update(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_QUERY_KEY,
      })
    },
  })
}