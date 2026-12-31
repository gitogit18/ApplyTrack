import {
  Building2,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

import type { Application } from '../../types/application'

interface RecentApplicationsProps {
  applications: Application[]
}

const statusStyles: Record<string, string> = {
  Applied: 'bg-sky-100 text-sky-700',
  Assessment: 'bg-violet-100 text-violet-700',
  Interview: 'bg-amber-100 text-amber-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

export default function RecentApplications({
  applications,
}: RecentApplicationsProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="font-semibold text-slate-900">
            Recent Applications
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Your latest job application activity
          </p>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <Building2 className="mx-auto text-slate-300" size={30} />
          <p className="mt-3 text-sm font-medium text-slate-600">
            No applications yet
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Your recent applications will appear here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {applications.slice(0, 3).map((application) => (
            <div
              key={application.id}
              className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                  <Building2 size={19} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {application.company_name}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {application.position}
                  </p>

                  {application.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin size={12} />
                      {application.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    statusStyles[application.status]
                  }`}
                >
                  {application.status}
                </span>

                <ArrowUpRight size={16} className="text-slate-300" />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
