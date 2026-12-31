import { useState } from 'react'
import { X } from 'lucide-react'
import { useCreateApplication } from '../../hooks/useCreateApplication'
import type {
  ApplicationStatus,
  CreateApplicationData,
} from '../../types/application'

interface AddApplicationModalProps {
  onClose: () => void
}

const initialForm: CreateApplicationData = {
  company_name: '',
  position: '',
  status: 'Applied',
  job_type: '',
  location: '',
  job_url: '',
  applied_at: new Date().toISOString().split('T')[0],
  notes: '',
}

export default function AddApplicationModal({
  onClose,
}: AddApplicationModalProps) {
  const [form, setForm] = useState<CreateApplicationData>(initialForm)
  const createApplication = useCreateApplication()

  function handleChange(
    field: keyof CreateApplicationData,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      await createApplication.mutateAsync(form)
      onClose()
    } catch (error) {
      console.error('Failed to create application:', error)
    }
  }

  const statuses: ApplicationStatus[] = [
    'Applied',
    'Assessment',
    'Interview',
    'Offer',
    'Rejected',
  ]

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Add Application
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Keep track of a new job opportunity.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Company Name *
            </label>
            <input
              required
              maxLength={255}
              className={inputClass}
              placeholder="e.g. Google"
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
              placeholder="e.g. Frontend Developer"
              value={form.position}
              onChange={(e) => handleChange('position', e.target.value)}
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
                placeholder="Full-time"
                value={form.job_type ?? ''}
                onChange={(e) => handleChange('job_type', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Location
            </label>
            <input
              className={inputClass}
              placeholder="Yogyakarta"
              value={form.location ?? ''}
              onChange={(e) => handleChange('location', e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Job Posting URL
            </label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={form.job_url ?? ''}
              onChange={(e) => handleChange('job_url', e.target.value)}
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
              onChange={(e) => handleChange('applied_at', e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Notes
            </label>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Additional information..."
              value={form.notes ?? ''}
              onChange={(e) => handleChange('notes', e.target.value)}
            />
          </div>

          {createApplication.isError && (
            <p className="text-sm text-red-600">
              Failed to create application. Check your inputs and try again.
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={createApplication.isPending}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {createApplication.isPending
                ? 'Saving...'
                : 'Save Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}