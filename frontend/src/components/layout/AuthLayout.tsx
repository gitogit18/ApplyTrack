import type { ReactNode } from 'react'
import { BriefcaseBusiness, CalendarDays, ChartNoAxesCombined } from 'lucide-react'
interface AuthLayoutProps {
  children: ReactNode
  subtitle: string
}

export default function AuthLayout({ children, subtitle }: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F8FAFC] p-0 md:p-5 lg:p-8">
      <div className="mx-auto grid min-h-screen max-w-[1440px] overflow-hidden bg-white shadow-xl md:min-h-[calc(100vh-40px)] md:rounded-[28px] lg:min-h-[calc(100vh-64px)] lg:grid-cols-2">

        {/* Left panel */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#0B1120] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                <BriefcaseBusiness size={21} />
              </div>
              <span className="text-xl font-bold tracking-tight">ApplyTrack</span>
            </div>
          </div>

          <div className="relative z-10 max-w-xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-medium text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              YOUR CAREER, ORGANIZED
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Your Career Journey,
              <span className="block text-blue-400">Organized.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
              Keep every job application, interview, and follow-up
              in one place. Focus on your next opportunity, not
              scattered spreadsheets.
            </p>

            <div className="mt-12 space-y-5">
              {[
                {
                  icon: BriefcaseBusiness,
                  title: 'Track every application',
                  description: 'Know exactly where you stand.',
                },
                {
                  icon: CalendarDays,
                  title: 'Never miss a follow-up',
                  description: 'Keep your career schedule organized.',
                },
                {
                  icon: ChartNoAxesCombined,
                  title: 'See your progress',
                  description: 'Understand your job search at a glance.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-blue-400 ring-1 ring-white/10">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-500">
            <span>Make every application count.</span>
            <span>© 2026 ApplyTrack</span>
          </div>
        </section>

        {/* Right panel */}
        <section className="flex min-h-screen items-center justify-center bg-white px-6 py-12 md:min-h-0 md:px-12 lg:px-14 xl:px-20">
          <div className="w-full max-w-md">
            <div className="mb-10 lg:hidden">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <BriefcaseBusiness size={21} />
                </div>
                <span className="text-xl font-bold text-[#0F172A]">ApplyTrack</span>
              </div>
            </div>

            {children}

            <p className="mt-12 text-center text-xs text-[#94A3B8]">
              {subtitle}
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
