import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  X,
  MapPin,
  CalendarDays,
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  Pencil,
  Trash2,
  Save,
  ArrowLeft,
} from 'lucide-react'

import type {
  Application,
  ApplicationStatus,
  CreateApplicationData,
} from '../../types/application'

import { useUpdateApplication } from '../../hooks/useUpdateApplication'
import { useDeleteApplication } from '../../hooks/useDeleteApplication'

interface ApplicationDetailDrawerProps {
  application: Application
  onClose: () => void
}

const statuses: ApplicationStatus[] = [
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
]

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: 'bg-sky-100 text-sky-700',
  Assessment: 'bg-violet-100 text-violet-700',
  Interview: 'bg-amber-100 text-amber-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

export default function ApplicationDetailDrawer({
  application,
  onClose,
}: ApplicationDetailDrawerProps) {
  const [isEditing, setIsEditing] = useState(false)

  const [form, setForm] = useState<CreateApplicationData>({
    company_name: application.company_name,
    position: application.position,
    status: application.status,
    job_type: application.job_type ?? '',
    location: application.location ?? '',
    job_url: application.job_url ?? '',
    applied_at: application.applied_at?.slice(0, 10) ?? '',
    notes: application.notes ?? '',
  })

  const updateApplication = useUpdateApplication()
  const deleteApplication = useDeleteApplication()

  useEffect(() => {
    setForm({
      company_name: application.company_name,
      position: application.position,
      status: application.status,
      job_type: application.job_type ?? '',
      location: application.location ?? '',
      job_url: application.job_url ?? '',
      applied_at: application.applied_at?.slice(0, 10) ?? '',
      notes: application.notes ?? '',
    })
    setIsEditing(false)
  }, [application])

  function handleChange(
    field: keyof CreateApplicationData,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      await updateApplication.mutateAsync({
        id: application.id,
        data: form,
      })

      setIsEditing(false)
    } catch (error) {
      console.error('Failed to update application:', error)
       if (axios.isAxiosError(error)) {

        console.error('Status:', error.response?.status)
        console.error('Response:', error.response?.data)
       }
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application at ${application.company_name}?`,
    )

    if (!confirmed) return

    try {
      await deleteApplication.mutateAsync(application.id)
      onClose()
    } catch (error) {
      console.error('Failed to delete application:', error)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  const appliedDate = application.applied_at
    ? new Date(application.applied_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Not specified'

  const createdDate = new Date(application.created_at).toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  )

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close detail panel"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/30"
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {isEditing ? 'Edit Application' : 'Application Details'}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              {application.company_name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {isEditing ? (
          /* Edit Mode */
          <form
            onSubmit={handleSave}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Company Name *
                </label>
                <input
                  required
                  maxLength={255}
                  className={inputClass}
                  value={form.company_name}
                  onChange={(e) =>
                    handleChange('company_name', e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Position *
                </label>
                <input
                  required
                  maxLength={255}
                  className={inputClass}
                  value={form.position}
                  onChange={(e) =>
                    handleChange('position', e.target.value)
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    className={inputClass}
                    value={form.status}
                    onChange={(e) =>
                      handleChange('status', e.target.value)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Job Type
                  </label>
                  <input
                    className={inputClass}
                    value={form.job_type ?? ''}
                    onChange={(e) =>
                      handleChange('job_type', e.target.value)
                    }
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Location
                </label>
                <input
                  className={inputClass}
                  value={form.location ?? ''}
                  onChange={(e) =>
                    handleChange('location', e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Job Posting URL
                </label>
                <input
                  type="url"
                  className={inputClass}
                  value={form.job_url ?? ''}
                  onChange={(e) =>
                    handleChange('job_url', e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Application Date
                </label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.applied_at ?? ''}
                  onChange={(e) =>
                    handleChange('applied_at', e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Notes
                </label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={form.notes ?? ''}
                  onChange={(e) =>
                    handleChange('notes', e.target.value)
                  }
                />
              </div>

              {updateApplication.isError && (
                <p className="text-sm text-red-600">
                  Failed to update application. Please check your inputs.
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                disabled={updateApplication.isPending}
                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                <ArrowLeft size={16} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={updateApplication.isPending}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <Save size={16} />
                {updateApplication.isPending ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          /* View Mode */
          <>
            <div className="flex-1 space-y-7 overflow-y-auto p-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {application.position}
                </h3>

                <div className="mt-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-900">
                  Application Information
                </h4>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="mt-1 text-sm text-slate-700">
                      {application.location || 'Not specified'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness
                    size={18}
                    className="mt-0.5 text-slate-400"
                  />
                  <div>
                    <p className="text-xs text-slate-400">Job Type</p>
                    <p className="mt-1 text-sm text-slate-700">
                      {application.job_type || 'Not specified'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={18}
                    className="mt-0.5 text-slate-400"
                  />
                  <div>
                    <p className="text-xs text-slate-400">
                      Application Date
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {appliedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={18}
                    className="mt-0.5 text-slate-400"
                  />
                  <div>
                    <p className="text-xs text-slate-400">Date Added</p>
                    <p className="mt-1 text-sm text-slate-700">
                      {createdDate}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <div className="flex items-center gap-2">
                  <FileText size={17} className="text-slate-400" />
                  <h4 className="text-sm font-semibold text-slate-900">
                    Notes
                  </h4>
                </div>

                <p className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                  {application.notes || 'No notes added yet.'}
                </p>
              </div>

              {application.job_url && (
                <a
                  href={application.job_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                >
                  View Job Posting
                  <ExternalLink size={16} />
                </a>
              )}

              {deleteApplication.isError && (
                <p className="text-sm text-red-600">
                  Failed to delete application. Please try again.
                </p>
              )}
            </div>

            <div className="flex justify-between border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteApplication.isPending}
                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={16} />
                {deleteApplication.isPending ? 'Deleting...' : 'Delete'}
              </button>

              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Application
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
