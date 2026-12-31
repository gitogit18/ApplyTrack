import { useMutation, useQueryClient } from '@tanstack/react-query'
import { applicationService } from '../services/application.service'
import { APPLICATIONS_QUERY_KEY } from './useApplications'

export function useDeleteApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => applicationService.delete(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_QUERY_KEY,
      })
    },
  })
}