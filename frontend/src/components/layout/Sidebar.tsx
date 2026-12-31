import {
  LayoutDashboard,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  BriefcaseBusiness,
  LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const navigation = [
  { label: 'My Applications', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Calendar', path: '/calendar', icon: CalendarDays },
  { label: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
]

export default function Sidebar() {
  const { logout } = useAuth()

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-6">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <BriefcaseBusiness size={21} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          ApplyTrack
        </span>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="flex-1 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <item.icon size={19} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-slate-100 pt-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50">
          <Settings size={19} />
          Settings
        </button>

        <button
          onClick={async () => {
            try {
              await logout()
            } catch (error) {
              console.error('Logout failed:', error)
            }
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 hover:bg-red-50"
        >
          <LogOut size={19} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
