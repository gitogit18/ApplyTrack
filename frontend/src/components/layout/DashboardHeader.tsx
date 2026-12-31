import { Search, Bell } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function DashboardHeader() {
  const { user } = useAuth()

  return (
    <header className="flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">
          My Applications
        </h1>
        <p className="text-xs text-slate-500">
          Manage your job search journey.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex">
          <Search size={17} className="text-slate-400" />
          <span className="text-sm text-slate-400">Search applications...</span>
          <kbd className="ml-8 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-400">
            /
          </kbd>
        </div>

        <button className="relative text-slate-500 hover:text-slate-900">
          <Bell size={20} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          {user?.name?.charAt(0).toUpperCase() ?? 'U'}
        </div>
      </div>
    </header>
  )
}
