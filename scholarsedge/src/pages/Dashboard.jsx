import React from 'react';
import {
  LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { TrendingUp, Award, BookOpen, AlertTriangle, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { cgpaHistory, currentSubjects, heatmapData, student } from '../data/mockData';

/* ── Heatmap colour tokens ── */
const heatCell = (v) => {
  if (v >= 85) return { bg: '#1B3575', text: '#fff' };
  if (v >= 70) return { bg: '#3B82F6', text: '#fff' };
  if (v >= 60) return { bg: '#F59E0B', text: '#fff' };
  return { bg: '#EF4444', text: '#fff' };
};

const subjectCols = ['DAA', 'CN', 'OS', 'DBMS', 'TOC', 'SE'];

/* ── Custom Tooltip ── */
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0D1B3E] text-white rounded-lg px-3.5 py-2.5 shadow-xl text-[12px]">
      <p className="font-semibold text-gold-400 mb-0.5">{label || payload[0]?.payload?.semester || payload[0]?.payload?.shortName}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-white/80">{p.name || 'Value'}: <span className="font-bold text-white">{p.value}</span></p>
      ))}
    </div>
  );
};

/* ── Trend Icon ── */
const TrendIcon = ({ trend }) => {
  if (trend === 'up')   return <ArrowUpRight size={12} className="text-emerald-500" />;
  if (trend === 'down') return <ArrowDownRight size={12} className="text-red-500" />;
  return <Minus size={12} className="text-slate-400" />;
};

/* ── Grade chip colours ── */
const gradeColor = (g) => {
  if (g === 'A+' || g === 'A') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (g === 'B+' || g === 'B') return 'bg-blue-50 text-blue-700 border-blue-200';
  return 'bg-amber-50 text-amber-700 border-amber-200';
};

export default function Dashboard() {
  const weakSubjects = currentSubjects.filter(s => s.marks < 65);
  const topSubject   = [...currentSubjects].sort((a, b) => b.marks - a.marks)[0];

  return (
    <div className="p-6 space-y-5">

      {/* ── KPI Row ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          icon={<Award size={16} className="text-white" />}
          iconBg="bg-[#1B3575]"
          label="Current CGPA"
          value={student.cgpa}
          trend="+0.22 vs last semester"
          trendPositive
          highlight
        />
        <KpiCard
          icon={<TrendingUp size={16} className="text-emerald-600" />}
          iconBg="bg-emerald-50"
          label="Best Subject"
          value={topSubject.shortName}
          trend={`${topSubject.marks}/100 · Grade ${topSubject.grade}`}
          trendPositive
        />
        <KpiCard
          icon={<BookOpen size={16} className="text-blue-600" />}
          iconBg="bg-blue-50"
          label="Enrolled Subjects"
          value={currentSubjects.length}
          trend="Semester 6 · CSE"
        />
        <KpiCard
          icon={<AlertTriangle size={16} className="text-amber-600" />}
          iconBg="bg-amber-50"
          label="Needs Attention"
          value={weakSubjects.length}
          trend={weakSubjects.map(s => s.shortName).join(', ') || 'All clear'}
          trendNegative={weakSubjects.length > 0}
        />
      </div>

      {/* ── Charts ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* CGPA Trend */}
        <div className="card p-5">
          <ChartHeader title="CGPA Progression" sub="Semester-wise trend" badge="Improving" badgeGreen />
          <ResponsiveContainer width="100%" height={195}>
            <LineChart data={cgpaHistory} margin={{ top: 8, right: 12, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="semester" tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
              <YAxis domain={[7.4, 9.0]} tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }} />
              <ReferenceLine y={8.0} stroke="#C9A030" strokeDasharray="4 3" strokeOpacity={0.6} />
              <Line
                type="monotone" dataKey="cgpa" name="CGPA"
                stroke="#1B3575" strokeWidth={2.5}
                dot={{ fill: '#fff', stroke: '#1B3575', strokeWidth: 2.5, r: 4 }}
                activeDot={{ r: 6, fill: '#1B3575', stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-[10.5px] text-slate-400 mt-1 text-right">Dashed line = 8.0 benchmark</p>
        </div>

        {/* Subject Marks */}
        <div className="card p-5">
          <ChartHeader title="Subject-wise Scores" sub="Internal assessment marks" badge="2 Below Pass" badgeAmber />
          <ResponsiveContainer width="100%" height={195}>
            <BarChart data={currentSubjects} margin={{ top: 8, right: 12, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="shortName" tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f8fafc' }} />
              <ReferenceLine y={65} stroke="#ef4444" strokeDasharray="4 3" strokeOpacity={0.5} />
              <Bar dataKey="marks" name="Marks" radius={[5, 5, 0, 0]}>
                {currentSubjects.map((s, i) => (
                  <Cell key={i} fill={s.marks < 65 ? '#EF4444' : s.marks >= 80 ? '#1B3575' : '#60A5FA'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-1 justify-end">
            {[['#1B3575','High (≥80)'],['#60A5FA','Average'],['#EF4444','Below pass']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Heatmap ── */}
      <div className="card p-5">
        <ChartHeader title="Weekly Performance Heatmap" sub="Class test & assignment scores across weeks" />
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-center text-[12px]">
            <thead>
              <tr>
                <th className="py-1.5 pr-5 text-left section-label w-12">Week</th>
                {subjectCols.map(s => (
                  <th key={s} className="py-1.5 px-2 text-[11px] font-semibold text-slate-600">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map(row => (
                <tr key={row.week}>
                  <td className="py-1.5 pr-5 text-left text-[11px] font-medium text-slate-400">{row.week}</td>
                  {subjectCols.map(s => {
                    const { bg, text } = heatCell(row[s]);
                    return (
                      <td key={s} className="py-1 px-1">
                        <span
                          className="inline-flex items-center justify-center w-11 h-7 rounded-md text-[11px] font-semibold"
                          style={{ background: bg, color: text }}
                        >{row[s]}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center gap-5 mt-4">
            {[['#1B3575','Excellent (≥85)'],['#3B82F6','Good (70–84)'],['#F59E0B','Average (60–69)'],['#EF4444','Below avg (<60)']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: c }} />{l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Subject Table ── */}
      <div className="card p-5">
        <ChartHeader title="Subject Details" sub="Full breakdown for Semester 6" />
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-2.5 text-left section-label pl-1">Code</th>
                <th className="pb-2.5 text-left section-label">Subject</th>
                <th className="pb-2.5 text-center section-label">Score</th>
                <th className="pb-2.5 text-center section-label">Grade</th>
                <th className="pb-2.5 text-center section-label">Attendance</th>
                <th className="pb-2.5 text-left section-label pl-4">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentSubjects.map(s => (
                <tr key={s.code} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 pl-1 font-mono text-[11px] font-semibold text-slate-400">{s.code}</td>
                  <td className="py-3 font-medium text-slate-800">{s.name}</td>
                  <td className="py-3 text-center">
                    <span className={`font-bold tabular-nums ${s.marks >= 80 ? 'text-emerald-600' : s.marks >= 65 ? 'text-blue-600' : 'text-red-500'}`}>
                      {s.marks}
                    </span>
                    <span className="text-slate-300 text-[11px]">/100</span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold border ${gradeColor(s.grade)}`}>
                      {s.grade}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`font-semibold tabular-nums text-[12px] ${s.attendance < 75 ? 'text-red-500' : 'text-emerald-600'}`}>
                      {s.attendance}%
                    </span>
                  </td>
                  <td className="py-3 pl-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${s.marks >= 80 ? 'bg-emerald-500' : s.marks >= 65 ? 'bg-blue-500' : 'bg-red-500'}`}
                          style={{ width: `${s.marks}%` }}
                        />
                      </div>
                      <TrendIcon trend={s.trend} />
                    </div>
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

/* ── KPI Card ── */
function KpiCard({ icon, iconBg, label, value, trend, trendPositive, trendNegative, highlight }) {
  return (
    <div className={`rounded-xl border p-5 ${highlight ? 'bg-[#1B3575] border-navy-800' : 'bg-white border-slate-200'}`}
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${highlight ? 'bg-white/15' : iconBg}`}>
          {icon}
        </div>
        <p className={`text-[10.5px] font-semibold uppercase tracking-[0.06em] ${highlight ? 'text-white/50' : 'text-slate-400'}`}>
          {label}
        </p>
      </div>
      <p className={`text-[26px] font-bold leading-none mb-1.5 tabular-nums ${highlight ? 'text-white' : 'text-slate-900'}`}>
        {value}
      </p>
      <p className={`text-[11.5px] font-medium ${
        trendPositive ? 'text-emerald-400' :
        trendNegative ? 'text-red-400' :
        highlight ? 'text-white/40' : 'text-slate-400'
      }`}>
        {trendPositive && '↑ '}{trendNegative && '⚑ '}{trend}
      </p>
    </div>
  );
}

/* ── Chart Section Header ── */
function ChartHeader({ title, sub, badge, badgeGreen, badgeAmber }) {
  return (
    <div className="flex items-start justify-between mb-1">
      <div>
        <h2 className="text-[14px] font-bold text-slate-800 leading-tight">{title}</h2>
        <p className="text-[11.5px] text-slate-400 mt-0.5">{sub}</p>
      </div>
      {badge && (
        <span className={`text-[10.5px] font-semibold px-2.5 py-1 rounded-full border ${
          badgeGreen ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
          badgeAmber ? 'bg-amber-50 text-amber-700 border-amber-200' :
          'bg-slate-100 text-slate-600 border-slate-200'
        }`}>{badge}</span>
      )}
    </div>
  );
}
