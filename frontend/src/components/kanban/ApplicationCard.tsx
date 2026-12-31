import { MapPin, CalendarDays, ExternalLink } from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { Application } from '../../types/application'

interface ApplicationCardProps {
  application: Application
  onClick?: () => void
}

export default function ApplicationCard({
  application,
  onClick,
}: ApplicationCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: application.id,
      data: {
        status: application.status,
      },
    })

  const appliedDate = application.applied_at
    ? new Date(application.applied_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null

  return (
    <article
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={onClick}
      style={{
        transform: CSS.Transform.toString(transform),
        opacity: isDragging ? 0.4 : 1,
        touchAction: 'none',
      }}
      className="cursor-grab rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md active:cursor-grabbing"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-800">
            {application.company_name}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {application.position}
          </p>
        </div>

        {application.job_url && (
          <a
            href={application.job_url}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="text-slate-400 hover:text-blue-600"
            aria-label="Open job posting"
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>

      <div className="space-y-2 text-xs text-slate-500">
        {application.location && (
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>{application.location}</span>
          </div>
        )}

        {appliedDate && (
          <div className="flex items-center gap-2">
            <CalendarDays size={14} />
            <span>Applied {appliedDate}</span>
          </div>
        )}
      </div>

      {application.job_type && (
        <div className="mt-4">
          <span className="rounded-md bg-white/80 px-2 py-1 text-xs font-medium text-blue-700">
            {application.job_type}
          </span>
        </div>
      )}
    </article>
  )
}