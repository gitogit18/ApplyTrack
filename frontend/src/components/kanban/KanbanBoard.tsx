import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { useDroppable } from '@dnd-kit/core'

import type {
  Application,
  ApplicationStatus,
} from '../../types/application'

import ApplicationCard from './ApplicationCard'
import { useUpdateApplicationStatus } from '../../hooks/useUpdateApplicationStatus'

interface KanbanBoardProps {
  applications: Application[]
  onApplicationClick: (application: Application) => void
}

const columns: {
  status: ApplicationStatus
  label: string
  color: string
}[] = [
  { status: 'Applied', label: 'Applied', color: 'bg-sky-500' },
  { status: 'Assessment', label: 'Assessment', color: 'bg-violet-500' },
  { status: 'Interview', label: 'Interview', color: 'bg-amber-500' },
  { status: 'Offer', label: 'Offer', color: 'bg-green-500' },
  { status: 'Rejected', label: 'Rejected', color: 'bg-red-500' },
]

function KanbanColumn({
  column,
  applications,
  onApplicationClick,
}: {
  column: (typeof columns)[number]
  applications: Application[]
  onApplicationClick: (application: Application) => void
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.status,
  })

  return (
    <section className="flex min-h-0 w-[280px] min-w-[280px] flex-col">
      <div className="mb-4 flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${column.color}`} />
        <h2 className="text-sm font-semibold text-slate-700">
          {column.label}
        </h2>
        <span className="rounded-md bg-slate-200 px-1.5 py-0.5 text-xs text-slate-600">
          {applications.length}
        </span>
      </div>

      <div
        ref={setNodeRef}
        className={`max-h-[calc(100vh-220px)] min-h-0 flex-1 overflow-y-auto rounded-xl p-3 transition-colors ${
          isOver ? 'bg-blue-100' : 'bg-slate-100/80'
        }`}
      >
        {applications.length > 0 ? (
          <div className="flex flex-col gap-3">
            {applications.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
                onClick={() => onApplicationClick(application)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-300 p-4">
            <p className="text-center text-xs text-slate-400">
              No applications yet
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default function KanbanBoard({
  applications,
  onApplicationClick,
}: KanbanBoardProps) {
  const updateStatus = useUpdateApplicationStatus()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over) return

    const applicationId = Number(active.id)
    const newStatus = String(over.id) as ApplicationStatus

    const application = applications.find(
      (item) => item.id === applicationId,
    )

    if (!application || application.status === newStatus) return

    updateStatus.mutate({
      id: applicationId,
      status: newStatus,
    })
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex min-h-[500px] gap-5 overflow-x-auto pb-4">
        {columns.map((column) => {
          const columnApplications = applications.filter(
            (application) => application.status === column.status,
          )

          return (
            <KanbanColumn
              key={column.status}
              column={column}
              applications={columnApplications}
              onApplicationClick={onApplicationClick}
            />
          )
        })}
      </div>
    </DndContext>
  )
}
