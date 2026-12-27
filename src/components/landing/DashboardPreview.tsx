import {
  BarChart2,
  CheckSquare,
  FileText,
  Home,
  Plus,
  Settings,
  Users,
} from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';

function PollThumbTech() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E7] border border-[#FFE1D2] shrink-0">
      <svg className="h-4 w-4 text-[#F15A24]" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="10" width="3.5" height="7" rx="1.2" fill="currentColor" opacity="0.5" />
        <rect x="8.2" y="6" width="3.5" height="11" rx="1.2" fill="currentColor" />
        <rect x="14.5" y="3" width="3.5" height="14" rx="1.2" fill="currentColor" opacity="0.75" />
      </svg>
    </span>
  );
}

function PollThumbFest() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFE8D9] border border-[#FFD3B9] shrink-0">
      <svg className="h-4 w-4 text-[#E64A12]" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="14" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 8.5H17" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="12" r="1.2" fill="currentColor" />
        <circle cx="11" cy="12" r="1.2" fill="currentColor" />
      </svg>
    </span>
  );
}

function PollThumbFeature() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF0E7] border border-[#EDE3DC] shrink-0">
      <svg className="h-4 w-4 text-[#F15A24]" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 3L12.2 7.5L17 8.2L13.5 11.6L14.3 16.4L10 14.1L5.7 16.4L6.5 11.6L3 8.2L7.8 7.5L10 3Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
    </span>
  );
}

export function DashboardPreview() {
  const sidebarItems = [
    { label: 'Dashboard', icon: Home, active: true },
    { label: 'My Polls', icon: FileText, active: false },
    { label: 'Create Poll', icon: Plus, active: false },
    { label: 'Analytics', icon: BarChart2, active: false },
    { label: 'Settings', icon: Settings, active: false },
  ];

  const metrics = [
    {
      value: '12',
      label: 'Total Polls',
      icon: CheckSquare,
      badgeBg: 'bg-[#FFF0E7] text-[#F15A24]',
    },
    {
      value: '8.4K',
      label: 'Total Votes',
      icon: BarChart2,
      badgeBg: 'bg-[#FFE1D2] text-[#F15A24]',
    },
    {
      value: '3',
      label: 'Active Polls',
      icon: Users,
      badgeBg: 'bg-[#ECFDF3] text-[#16A34A]',
    },
  ];

  const recentPolls = [
    {
      title: 'Which tech do you prefer?',
      votes: '1,248 votes',
      live: true,
      Thumb: PollThumbTech,
    },
    {
      title: 'Best time for our college fest?',
      votes: '432 votes',
      live: false,
      Thumb: PollThumbFest,
    },
    {
      title: 'Which feature should we build next?',
      votes: '1,105 votes',
      live: false,
      Thumb: PollThumbFeature,
    },
  ];

  return (
    <div className="w-full rounded-[26px] border border-[#EDE3DC] bg-white shadow-[0_24px_56px_-16px_rgba(241,90,36,0.16),0_6px_18px_-6px_rgba(23,23,23,0.06)] overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Dashboard Sidebar */}
        <aside className="md:col-span-4 lg:col-span-3 border-b md:border-b-0 md:border-r border-[#EDE3DC] bg-[#FAF7F2] p-4 sm:p-5 flex flex-col">
          <div className="mb-5">
            <VoxPopLogo variant="compact" size="sm" showRays={false} />
          </div>

          <nav className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible" aria-label="Dashboard preview menu">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={[
                    'flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0',
                    item.active
                      ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-[0_6px_14px_-4px_rgba(241,90,36,0.45)]'
                      : 'text-[#5F5A56]',
                  ].join(' ')}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Dashboard Workspace */}
        <div className="md:col-span-8 lg:col-span-9 p-4 sm:p-6 bg-white">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#171717] tracking-[-0.02em]">
                Good Morning!
              </h3>
              <p className="mt-0.5 text-xs text-[#5F5A56]">
                Create polls, track results and engage your audience.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(241,90,36,0.4)] shrink-0">
              <Plus className="h-3 w-3" aria-hidden="true" />
              Create Poll
            </span>
          </div>

          {/* Summary Stat Cards */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="flex items-center gap-2.5 rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-3 py-2.5"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${metric.badgeBg}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-sm sm:text-base font-extrabold text-[#171717] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-[10px] sm:text-[11px] font-medium text-[#5F5A56] truncate">
                      {metric.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Polls List */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs font-bold text-[#171717]">Recent Polls</p>
              <span className="text-[11px] font-semibold text-[#F15A24]">View All →</span>
            </div>

            <div className="space-y-2">
              {recentPolls.map((poll) => {
                const Thumb = poll.Thumb;
                return (
                  <div
                    key={poll.title}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#EDE3DC] bg-white px-3 py-2 shadow-[0_1px_3px_0_rgba(23,23,23,0.02)]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Thumb />
                      <p className="text-xs font-semibold text-[#171717] truncate">{poll.title}</p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {poll.live ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E63B19] px-2 py-0.5 text-[10px] font-bold text-white">
                          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                          Live
                        </span>
                      ) : null}
                      <span className="text-[11px] font-semibold text-[#5F5A56] tabular-nums">
                        {poll.votes}
                      </span>
                      <BarChart2 className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
