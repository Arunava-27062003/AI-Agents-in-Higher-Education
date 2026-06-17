import React from 'react';
import {
  LayoutDashboard, BookOpen, Users, Briefcase, Bell, LogOut,
  GraduationCap, ChevronRight,
} from 'lucide-react';
import { student } from '../data/mockData';

const navItems = [
  { id: 'dashboard',      label: 'Dashboard',              icon: LayoutDashboard },
  { id: 'exam',           label: 'Exam Recommendations',   icon: BookOpen },
  { id: 'mentorship',     label: 'Mentorship',             icon: Users },
  { id: 'career',         label: 'Career Counseling',      icon: Briefcase },
  { id: 'notifications',  label: 'Notifications',          icon: Bell, badge: 3 },
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside
      className="flex flex-col w-[220px] min-h-screen shrink-0 scrollbar-thin overflow-y-auto"
      style={{ background: 'var(--sidebar-bg)' }}
    >
      {/* Brand */}
      <div className="h-14 flex items-center gap-2.5 px-4 border-b" style={{ borderColor: 'var(--sidebar-border)' }}>
        <div className="w-7 h-7 bg-gold-500 rounded-lg flex items-center justify-center shrink-0">
          <GraduationCap size={14} className="text-[#0D1B3E]" />
        </div>
        <div>
          <p className="text-[13px] font-bold text-white leading-tight tracking-tight">ScholarsEdge</p>
          <p className="text-[9.5px] text-blue-300/70 font-medium uppercase tracking-[0.09em]">IEMCRP · Student Portal</p>
        </div>
      </div>

      {/* Student Info */}
      <div className="mx-3 mt-3 mb-1 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center text-[#0D1B3E] text-[11px] font-extrabold shrink-0">
            {student.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-white leading-tight truncate">{student.name}</p>
            <p className="text-[10px] text-blue-300/60 truncate">{student.rollNo}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[13px] font-bold text-gold-400 leading-tight">{student.cgpa}</p>
            <p className="text-[9px] text-blue-300/50 uppercase tracking-wide">cgpa</p>
          </div>
        </div>
        <div className="mt-2.5 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div className="h-full bg-gold-500 rounded-full" style={{ width: `${(student.cgpa / 10) * 100}%` }} />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 pt-3">
        <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-blue-300/40">Navigation</p>
        <ul className="space-y-0.5">
          {navItems.map(({ id, label, icon: Icon, badge }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <button
                  onClick={() => setActive(id)}
                  className={`
                    w-full relative flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium
                    transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/50
                    ${isActive
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-blue-200/60 hover:text-white hover:bg-white/[0.05]'
                    }
                  `}
                >
                  {isActive && (
                    <span className="absolute left-0 inset-y-2 w-0.5 bg-gold-500 rounded-r-full" />
                  )}
                  <Icon size={15} className={`shrink-0 ${isActive ? 'text-gold-400' : ''}`} />
                  <span className="flex-1 text-left leading-tight">{label}</span>
                  {badge && !isActive && (
                    <span className="w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0">
                      {badge}
                    </span>
                  )}
                  {isActive && <ChevronRight size={13} className="text-gold-400 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-2 pb-4 pt-2 border-t" style={{ borderColor: 'var(--sidebar-border)' }}>
        <div className="px-3 py-2 mb-2 rounded-lg text-[10.5px]" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <p className="font-semibold text-white/70 mb-0.5">Academic Year 2025–26</p>
          <p className="text-blue-300/50 leading-relaxed">{student.department}</p>
          <p className="text-blue-300/50">Section {student.section} · Batch {student.batch}</p>
        </div>
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] text-blue-300/50 hover:text-white hover:bg-white/[0.05] transition-colors">
          <LogOut size={13} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
