import React from 'react';
import { Bell, Search, Settings, ChevronDown } from 'lucide-react';

const pageTitles = {
  dashboard:     { title: 'Dashboard',               sub: 'Academic overview for Semester 6' },
  exam:          { title: 'Exam Recommendations',    sub: 'AI-powered preparation guide' },
  mentorship:    { title: 'Mentorship',              sub: 'Faculty mentors & session management' },
  career:        { title: 'Career Counseling',       sub: 'Career paths matched to your profile' },
  notifications: { title: 'Notifications',           sub: 'Alerts, milestones & reminders' },
};

export default function Header({ active, notifCount }) {
  const { title, sub } = pageTitles[active] || pageTitles.dashboard;

  return (
    <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center gap-4 sticky top-0 z-10">
      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-bold text-slate-900 leading-tight truncate">{title}</h1>
        <p className="text-[11px] text-slate-400 leading-tight hidden sm:block">{sub}</p>
      </div>

      {/* Search */}
      <div className="relative hidden lg:flex items-center">
        <Search size={13} className="absolute left-3 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search…"
          className="pl-8 pr-4 py-1.5 text-[13px] bg-slate-50 border border-slate-200 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-navy-300 focus:bg-white transition-all w-48
                     placeholder:text-slate-400"
        />
      </div>

      {/* Notifications */}
      <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-300">
        <Bell size={16} />
        {notifCount > 0 && (
          <span className="absolute top-1 right-1 w-[9px] h-[9px] bg-red-500 border-[1.5px] border-white rounded-full" />
        )}
      </button>

      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-300">
        <Settings size={16} />
      </button>

      {/* Divider */}
      <div className="w-px h-6 bg-slate-200" />

      {/* User chip */}
      <button className="flex items-center gap-2 px-1 py-0.5 rounded-lg hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-300">
        <div className="w-7 h-7 rounded-lg bg-navy-800 text-white flex items-center justify-center text-[11px] font-bold shrink-0"
          style={{ background: '#1B3575' }}>
          RS
        </div>
        <div className="hidden md:block text-left">
          <p className="text-[12px] font-semibold text-slate-800 leading-tight">Rahul Sharma</p>
          <p className="text-[10px] text-slate-400 leading-tight">CSE · Sem 6</p>
        </div>
        <ChevronDown size={12} className="text-slate-400 hidden md:block" />
      </button>
    </header>
  );
}
