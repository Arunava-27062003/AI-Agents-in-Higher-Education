import React, { useState } from 'react';
import {
  Bell, Check, Filter, FileText, Trophy, Users, AlertTriangle, Briefcase,
  BookOpen, Star, CheckCircle2, FlaskConical, Lock,
} from 'lucide-react';
import { notifications, badges } from '../data/mockData';

/* ── Priority config ── */
const priorityCfg = {
  critical: { bg: 'bg-red-50',     border: 'border-red-100',    dot: 'bg-red-500',     chip: 'bg-red-100 text-red-700' },
  warning:  { bg: 'bg-amber-50',   border: 'border-amber-100',  dot: 'bg-amber-500',   chip: 'bg-amber-100 text-amber-700' },
  positive: { bg: 'bg-emerald-50', border: 'border-emerald-100',dot: 'bg-emerald-500', chip: 'bg-emerald-100 text-emerald-700' },
  info:     { bg: 'bg-blue-50',    border: 'border-blue-100',   dot: 'bg-blue-400',    chip: 'bg-blue-100 text-blue-700' },
};

/* ── Type → Lucide icon mapping (replaces emoji) ── */
const notifIcon = {
  exam:   { Icon: FileText,      bg: 'bg-slate-100',   color: 'text-slate-600' },
  badge:  { Icon: Trophy,        bg: 'bg-amber-100',   color: 'text-amber-600' },
  mentor: { Icon: Users,         bg: 'bg-blue-100',    color: 'text-blue-600' },
  alert:  { Icon: AlertTriangle, bg: 'bg-red-100',     color: 'text-red-600' },
  career: { Icon: Briefcase,     bg: 'bg-violet-100',  color: 'text-violet-600' },
};

/* ── Badge icon mapping (replaces emoji) ── */
const badgeIcon = {
  'DBMS Topper':      { Icon: Trophy,       bg: 'bg-amber-100',   color: 'text-amber-600' },
  'Dedicated Learner':{ Icon: BookOpen,     bg: 'bg-blue-100',    color: 'text-blue-600' },
  'Perfect Attendee': { Icon: CheckCircle2, bg: 'bg-emerald-100', color: 'text-emerald-600' },
  'Research Scholar': { Icon: FlaskConical, bg: 'bg-violet-100',  color: 'text-violet-600' },
  'Placement Ready':  { Icon: Briefcase,    bg: 'bg-slate-100',   color: 'text-slate-600' },
  'CGPA 9+':          { Icon: Star,         bg: 'bg-gold-300 bg-opacity-40', color: 'text-amber-600' },
};

const typeLabel = { exam: 'Exam', badge: 'Badge', mentor: 'Mentor', alert: 'Alert', career: 'Career' };
const filters   = ['All', 'Unread', 'Exam', 'Badge', 'Mentor', 'Career', 'Alert'];

export default function Notifications() {
  const [notifs, setNotifs] = useState(notifications);
  const [activeFilter, setActiveFilter] = useState('All');

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const markRead    = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));

  const filtered = notifs.filter(n => {
    if (activeFilter === 'All')    return true;
    if (activeFilter === 'Unread') return !n.read;
    return n.type === activeFilter.toLowerCase();
  });

  const unread = notifs.filter(n => !n.read).length;

  return (
    <div className="p-6 space-y-5">

      {/* ── Toolbar ── */}
      <div className="card p-4 flex items-center gap-4">
        <div className="flex items-center gap-2.5 flex-1">
          <Bell size={16} className="text-slate-500" />
          <span className="font-bold text-[14px] text-slate-800">Notifications</span>
          {unread > 0 && (
            <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </div>
        <button
          onClick={markAllRead}
          className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
        >
          <Check size={12} />Mark all read
        </button>
      </div>

      {/* ── Filters ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        <Filter size={13} className="text-slate-400 shrink-0" />
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`shrink-0 text-[12px] font-semibold px-3.5 py-1.5 rounded-full border transition-all duration-150 ${
              activeFilter === f
                ? 'bg-[#1B3575] text-white border-[#1B3575]'
                : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700'
            }`}
          >{f}</button>
        ))}
      </div>

      {/* ── Notification List ── */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="text-center py-14 text-slate-400">
            <Bell size={28} className="mx-auto mb-2.5 opacity-25" />
            <p className="text-[13px] font-medium">No notifications in this category</p>
          </div>
        )}
        {filtered.map(n => {
          const cfg = priorityCfg[n.priority];
          const iconCfg = notifIcon[n.type] || notifIcon.exam;
          const { Icon } = iconCfg;
          return (
            <div
              key={n.id}
              className={`relative flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-150
                ${n.read ? 'bg-white border-slate-100 hover:bg-slate-50/60' : `${cfg.bg} ${cfg.border}`}`}
              onClick={() => markRead(n.id)}
            >
              {/* Unread dot */}
              {!n.read && <span className={`absolute top-4 right-4 w-2 h-2 rounded-full ${cfg.dot}`} />}

              {/* Icon */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconCfg.bg}`}>
                <Icon size={15} className={iconCfg.color} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <p className={`text-[13px] text-slate-800 leading-tight ${!n.read ? 'font-bold' : 'font-semibold'}`}>
                    {n.title}
                  </p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${cfg.chip}`}>
                    {typeLabel[n.type]}
                  </span>
                </div>
                <p className="text-[12px] text-slate-500 leading-relaxed">{n.message}</p>
                <p className="text-[10.5px] text-slate-300 mt-1.5">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Achievement Badges ── */}
      <div className="card p-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center">
            <Trophy size={14} className="text-amber-600" />
          </div>
          <div>
            <h2 className="text-[14px] font-bold text-slate-800 leading-tight">Achievement Badges</h2>
            <p className="text-[11px] text-slate-400">2 of 6 earned</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {badges.map((badge, i) => {
            const iconCfg = badgeIcon[badge.title] || {};
            const { Icon: BadgeIcon = Trophy, bg: badgeBg = 'bg-slate-100', color: badgeColor = 'text-slate-500' } = iconCfg;
            return (
              <div
                key={i}
                className={`text-center p-3.5 rounded-xl border transition-all ${
                  badge.earned
                    ? 'bg-white border-amber-200/60 shadow-[0_1px_6px_rgba(201,160,48,0.12)]'
                    : 'bg-slate-50 border-slate-100 opacity-50 grayscale'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl ${badge.earned ? badgeBg : 'bg-slate-100'} flex items-center justify-center mx-auto mb-2`}>
                  {badge.earned
                    ? <BadgeIcon size={20} className={badgeColor} />
                    : <Lock size={16} className="text-slate-400" />}
                </div>
                <p className={`text-[11px] font-bold leading-tight ${badge.earned ? 'text-slate-800' : 'text-slate-400'}`}>
                  {badge.title}
                </p>
                <p className={`text-[10px] mt-1 ${badge.earned ? 'text-amber-600 font-medium' : 'text-slate-400'}`}>
                  {badge.earned ? badge.date : 'Locked'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
