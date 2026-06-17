import React, { useState } from 'react';
import {
  AlertTriangle, CheckCircle2, Clock, ExternalLink, Zap, Calendar,
  ChevronDown, ChevronUp, MapPin, BookMarked, BarChart3,
} from 'lucide-react';
import { examSchedule, studyPlan, mockTests, currentSubjects } from '../data/mockData';

const priorityChip = {
  Critical: 'bg-red-50 text-red-700 border-red-200',
  High:     'bg-amber-50 text-amber-700 border-amber-200',
  Medium:   'bg-blue-50 text-blue-700 border-blue-200',
};

const diffChip = {
  Hard:   'bg-red-50 text-red-600 border-red-100',
  Medium: 'bg-amber-50 text-amber-700 border-amber-100',
  Easy:   'bg-emerald-50 text-emerald-700 border-emerald-100',
};

const urgencyBadge = (days) => {
  if (days <= 7)  return { bar: 'bg-red-500',   chip: 'bg-red-500 text-white',   row: 'bg-red-50 border-red-100' };
  if (days <= 12) return { bar: 'bg-amber-500',  chip: 'bg-amber-500 text-white',  row: 'bg-amber-50 border-amber-100' };
  return                  { bar: 'bg-slate-500',  chip: 'bg-slate-600 text-white',  row: 'bg-slate-50 border-slate-100' };
};

export default function ExamRecommendations() {
  const [openPlan, setOpenPlan] = useState(null);
  const weak = currentSubjects.filter(s => s.marks < 65);

  return (
    <div className="p-6 space-y-5">

      {/* ── Weak Subject Alerts ── */}
      <div className="card p-5">
        <SectionHead icon={<AlertTriangle size={15} className="text-amber-500" />} title="Weak Subject Alerts" sub="Subjects requiring immediate focus" />
        {weak.length === 0 ? (
          <div className="flex items-center gap-2 text-emerald-600 text-[13px] mt-3">
            <CheckCircle2 size={15} /> All subjects are performing well.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {weak.map(s => {
              const exam = examSchedule.find(e => e.code === s.code);
              return (
                <div key={s.code} className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
                  <div className="w-10 h-10 bg-red-500 rounded-xl flex flex-col items-center justify-center text-white shrink-0">
                    <span className="text-[10px] font-bold leading-none">{s.shortName}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[13px] text-slate-800 leading-tight">{s.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[11px] text-slate-500">Score: <span className="font-bold text-red-600 tabular-nums">{s.marks}/100</span></span>
                      <span className={`text-[11px] font-semibold ${s.attendance < 75 ? 'text-red-600' : 'text-slate-500'}`}>
                        Att: {s.attendance}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 bg-red-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${s.marks}%` }} />
                    </div>
                    {exam && (
                      <p className="text-[10.5px] text-red-500 mt-1.5 font-medium flex items-center gap-1">
                        <Clock size={10} />Exam in {exam.daysLeft} days
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Upcoming Exams ── */}
      <div className="card p-5">
        <SectionHead icon={<Calendar size={15} className="text-navy-700" style={{ color: '#1B3575' }} />} title="Upcoming Exam Schedule" sub="End-semester examination timetable" />
        <div className="space-y-2 mt-4">
          {examSchedule.map((exam, i) => {
            const u = urgencyBadge(exam.daysLeft);
            return (
              <div key={i} className={`flex items-center gap-4 p-3.5 rounded-xl border ${u.row}`}>
                <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 text-white ${u.chip} font-bold`}
                  style={exam.daysLeft <= 7 ? {} : exam.daysLeft <= 12 ? {} : { background: '#334155' }}>
                  <span className="text-[18px] leading-none tabular-nums">{exam.daysLeft}</span>
                  <span className="text-[8px] font-medium opacity-80 uppercase tracking-wide">days</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[13px] text-slate-800 leading-tight">{exam.subject}</p>
                  <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Calendar size={10} />{exam.date} · {exam.time}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin size={10} />{exam.venue}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-slate-400 shrink-0">{exam.code}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── AI Study Plan ── */}
      <div className="card p-5">
        <SectionHead
          icon={<Zap size={15} className="text-gold-500" style={{ color: '#C9A030' }} />}
          title="AI-Generated Study Plan"
          sub="Personalised by marks, attendance & exam dates"
        />
        <div className="space-y-2 mt-4">
          {studyPlan.map((plan, i) => {
            const open = openPlan === i;
            const barColor = plan.color === 'red' ? '#EF4444' : plan.color === 'orange' ? '#F59E0B' : '#3B82F6';
            return (
              <div key={i} className={`border rounded-xl overflow-hidden transition-shadow ${open ? 'border-slate-300 shadow-sm' : 'border-slate-100'}`}>
                <button
                  className="w-full flex items-center gap-4 p-4 text-left hover:bg-slate-50/60 transition-colors"
                  onClick={() => setOpenPlan(open ? null : i)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-[13px] text-slate-800">{plan.subject}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${priorityChip[plan.priority]}`}>
                        {plan.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock size={10} />{plan.dailyHours}h/day
                      </span>
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${plan.completion}%`, background: barColor }} />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-600 tabular-nums">{plan.completion}%</span>
                    </div>
                  </div>
                  {open ? <ChevronUp size={14} className="text-slate-400 shrink-0" /> : <ChevronDown size={14} className="text-slate-400 shrink-0" />}
                </button>
                {open && (
                  <div className="px-4 pb-4 border-t border-slate-100">
                    <p className="section-label mt-3 mb-2">Key Topics</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {plan.topics.map((t, j) => (
                        <div key={j} className="flex items-center gap-2 text-[12.5px] text-slate-700 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                          <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                          {t}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                      <p className="text-[12px] text-slate-700">
                        <span className="font-semibold text-amber-700">AI Tip —</span>{' '}
                        Focus on <strong>{plan.topics[0]}</strong> first. It carries ~30% weightage in end-semester exams.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Mock Tests ── */}
      <div className="card p-5">
        <SectionHead icon={<BarChart3 size={15} className="text-slate-600" />} title="Recommended Mock Tests" sub="Curated resources for exam preparation" />
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-slate-100">
                {['Subject','Platform','Type','Questions','Duration','Difficulty',''].map(h => (
                  <th key={h} className={`pb-2.5 section-label ${h ? 'text-left' : 'text-center'} first:pl-0`}>{h || 'Start'}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockTests.map((t, i) => (
                <tr key={i} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 font-medium text-slate-800">{t.subject}</td>
                  <td className="py-3 text-slate-500">{t.platform}</td>
                  <td className="py-3">
                    <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{t.type}</span>
                  </td>
                  <td className="py-3 tabular-nums text-slate-700 font-medium">{t.questions} Qs</td>
                  <td className="py-3 text-slate-400 text-[12px]">{t.duration}</td>
                  <td className="py-3">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${diffChip[t.difficulty]}`}>{t.difficulty}</span>
                  </td>
                  <td className="py-3 text-right">
                    <button className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1B3575] hover:text-gold-600 transition-colors">
                      Start <ExternalLink size={11} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ icon, title, sub }) {
  return (
    <div className="flex items-center gap-2.5 mb-1">
      <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <h2 className="text-[14px] font-bold text-slate-800 leading-tight">{title}</h2>
        <p className="text-[11px] text-slate-400">{sub}</p>
      </div>
    </div>
  );
}
