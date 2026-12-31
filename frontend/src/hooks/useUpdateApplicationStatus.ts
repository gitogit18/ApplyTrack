import { useMutation, useQueryClient } from '@tanstack/react-query'
import { applicationService } from '../services/application.service'
import type {
  ApplicationListResponse,
  ApplicationStatus,
} from '../types/application'
import { APPLICATIONS_QUERY_KEY } from './useApplications'

interface UpdateStatusVariables {
  id: number
  status: ApplicationStatus
}

export function useUpdateApplicationStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: UpdateStatusVariables) =>
      applicationService.updateStatus(id, status),

    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({
        queryKey: APPLICATIONS_QUERY_KEY,
      })

      const previousData =
        queryClient.getQueryData<ApplicationListResponse>(
          APPLICATIONS_QUERY_KEY,
        )

      queryClient.setQueryData<ApplicationListResponse>(
        APPLICATIONS_QUERY_KEY,
        (old) => {
          if (!old) return old

          return {
            ...old,
            data: old.data.map((application) =>
              application.id === id
                ? { ...application, status }
                : application,
            ),
          }
        },
      )

      return { previousData }
    },

    onError: (_error, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          APPLICATIONS_QUERY_KEY,
          context.previousData,
        )
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: APPLICATIONS_QUERY_KEY,
      })
    },
  })
}