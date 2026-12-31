import {
  BriefcaseBusiness,
  Clock3,
  CalendarCheck,
  Trophy,
  XCircle,
} from 'lucide-react'

import type { DashboardData } from '../../types/dashboard'

interface SummaryCardsProps {
  data: DashboardData
}

export default function SummaryCards({ data }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total Applications',
      value: data.summary.total_applications,
      description: 'All submitted applications',
      icon: BriefcaseBusiness,
      color: 'text-blue-600',
      background: 'bg-blue-50',
    },
    {
      title: 'In Progress',
      value: data.summary.in_progress,
      description: 'Applied and Assessment',
      icon: Clock3,
      color: 'text-sky-600',
      background: 'bg-sky-50',
    },
    {
      title: 'Interviews',
      value: data.application_breakdown.Interview,
      description: 'Interview stage',
      icon: CalendarCheck,
      color: 'text-amber-600',
      background: 'bg-amber-50',
    },
    {
      title: 'Offers',
      value: data.summary.offers,
      description: 'Offers received',
      icon: Trophy,
      color: 'text-green-600',
      background: 'bg-green-50',
    },
    {
      title: 'Rejected',
      value: data.summary.rejected,
      description: 'Unsuccessful applications',
      icon: XCircle,
      color: 'text-red-600',
      background: 'bg-red-50',
    },
  ]

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.background} ${card.color}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">
              {card.title}
            </p>

            <h3 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              {card.value}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              {card.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}
