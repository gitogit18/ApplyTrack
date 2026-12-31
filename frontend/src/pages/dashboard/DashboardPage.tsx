import { useState } from 'react'
import { Plus } from 'lucide-react'

import AppLayout from '../../components/layout/AppLayout'
import KanbanBoard from '../../components/kanban/KanbanBoard'
import AddApplicationModal from '../../components/kanban/AddApplicationModal'
import ApplicationDetailDrawer from '../../components/kanban/ApplicationDetailDrawer'
import SummaryCards from '../../components/dashboard/SummaryCards'
import RecentApplications from '../../components/dashboard/RecentApplications'
import { useApplications } from '../../hooks/useApplications'
import { useDashboard } from '../../hooks/useDashboard'
import type { Application } from '../../types/application'

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null)

  const { data, isLoading, isError, error } = useApplications()
  const dashboardQuery = useDashboard()

  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Application Board
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of every opportunity in your job search.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>

      {dashboardQuery.isLoading ? (
        <div className="mb-8 text-sm text-slate-500">
          Loading dashboard summary...
        </div>
      ) : dashboardQuery.isError ? (
        <div className="mb-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Failed to load dashboard summary.
        </div>
      ) : dashboardQuery.data ? (
        <>
          <SummaryCards data={dashboardQuery.data.data} />

          <div className="mb-8">
            <RecentApplications
              applications={dashboardQuery.data.data.recent_applications}
            />
          </div>
        </>
      ) : null}

      {isLoading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading applications...
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Failed to load applications: {(error as Error).message}
        </div>
      ) : (
        <KanbanBoard
          applications={data?.data ?? []}
          onApplicationClick={setSelectedApplication}
        />
      )}

      {isModalOpen && (
        <AddApplicationModal
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {selectedApplication && (
        <ApplicationDetailDrawer
          application={
            data?.data.find(
              (item) => item.id === selectedApplication.id,
            ) ?? selectedApplication
          }
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </AppLayout>
  )
}
