import React, { useState } from 'react';
import {
  ChevronRight, CheckCircle2, Circle, Sparkles, Target, TrendingUp,
  Code2, BarChart3, GraduationCap, Rocket, Building2,
} from 'lucide-react';
import { careerPaths, interests, student } from '../data/mockData';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
} from 'recharts';

const pathIcons = {
  sde:     { Icon: Code2,         bg: 'bg-blue-50',    color: 'text-blue-600' },
  ds:      { Icon: BarChart3,     bg: 'bg-violet-50',  color: 'text-violet-600' },
  gate:    { Icon: GraduationCap, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  startup: { Icon: Rocket,        bg: 'bg-amber-50',   color: 'text-amber-600' },
};

const matchStyle = (m) => ({
  text:  m >= 85 ? 'text-emerald-600' : m >= 70 ? 'text-blue-600' : 'text-amber-600',
  bar:   m >= 85 ? 'bg-emerald-500'   : m >= 70 ? 'bg-blue-500'   : 'bg-amber-500',
  badge: m >= 85 ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                 : m >= 70 ? 'bg-blue-50 text-blue-700 border-blue-200'
                 : 'bg-amber-50 text-amber-700 border-amber-200',
});

const radarData = [
  { skill: 'DSA',   value: 82 },
  { skill: 'DBMS',  value: 88 },
  { skill: 'CN',    value: 61 },
  { skill: 'OS',    value: 75 },
  { skill: 'TOC',   value: 58 },
  { skill: 'SE',    value: 79 },
];

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0D1B3E] text-white rounded-lg px-3 py-2 shadow-xl text-[12px]">
      <p className="font-semibold text-gold-400">{payload[0].payload.skill}</p>
      <p>Score: <span className="font-bold">{payload[0].value}</span></p>
    </div>
  );
};

export default function CareerCounseling() {
  const [selectedInterests, setSelectedInterests] = useState(['Algorithms', 'Machine Learning', 'Web Development']);
  const [selectedPath, setSelectedPath] = useState(careerPaths[0]);

  const toggleInterest = (i) =>
    setSelectedInterests(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);

  const sorted = [...careerPaths].sort((a, b) => b.match - a.match);

  return (
    <div className="p-6 space-y-5">

      {/* ── Banner ── */}
      <div className="rounded-xl border border-[#1B3575]/20 p-5 flex items-center gap-5"
        style={{ background: 'linear-gradient(135deg, #0D1B3E 0%, #1B3575 100%)' }}>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles size={13} className="text-gold-400" style={{ color: '#C9A030' }} />
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: '#C9A030' }}>Career Intelligence</p>
          </div>
          <h2 className="text-[16px] font-bold text-white leading-snug">Career paths matched to your academic profile</h2>
          <p className="text-[12px] text-blue-200/60 mt-1">
            CGPA {student.cgpa} · CSE · Semester {student.semester} · {selectedInterests.length} interest{selectedInterests.length !== 1 ? 's' : ''} selected
          </p>
        </div>
        <div className="hidden md:flex w-14 h-14 rounded-2xl items-center justify-center shrink-0"
          style={{ background: 'rgba(255,255,255,0.08)' }}>
          <Target size={28} className="text-gold-400" style={{ color: '#C9A030' }} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* ── Left Column ── */}
        <div className="space-y-4">
          {/* Interest Picker */}
          <div className="card p-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-3">Your Interests</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`text-[11.5px] px-3 py-1.5 rounded-full border font-medium transition-all duration-150 ${
                    selectedInterests.includes(interest)
                      ? 'bg-[#1B3575] text-white border-[#1B3575]'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >{interest}</button>
              ))}
            </div>
          </div>

          {/* Skill Radar */}
          <div className="card p-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-1">Skill Radar</h3>
            <p className="text-[11px] text-slate-400 mb-2">Current semester performance profile</p>
            <ResponsiveContainer width="100%" height={210}>
              <RadarChart data={radarData} margin={{ top: 8, right: 20, left: 20, bottom: 8 }}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'Plus Jakarta Sans' }} />
                <Tooltip content={<ChartTooltip />} />
                <Radar name="Score" dataKey="value" stroke="#1B3575" fill="#1B3575" fillOpacity={0.15} strokeWidth={2}
                  dot={{ r: 3, fill: '#C9A030', strokeWidth: 0 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="xl:col-span-2 space-y-4">
          {/* Path Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sorted.map(path => {
              const { Icon, bg, color } = pathIcons[path.id] || {};
              const ms = matchStyle(path.match);
              const isSelected = selectedPath?.id === path.id;
              return (
                <button
                  key={path.id}
                  onClick={() => setSelectedPath(path)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 card-hover
                    ${isSelected ? 'border-[#1B3575]/30 bg-blue-50/40 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200'}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                      {Icon && <Icon size={17} className={color} />}
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${ms.badge}`}>
                      {path.match}% match
                    </span>
                  </div>
                  <p className="font-bold text-[13px] text-slate-800 leading-tight">{path.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 mb-2">{path.avgSalary}</p>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${ms.bar}`} style={{ width: `${path.match}%` }} />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                    <Building2 size={9} />Min CGPA {path.cgpaMin} · {path.duration}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          {selectedPath && (() => {
            const { Icon, bg, color } = pathIcons[selectedPath.id] || {};
            const ms = matchStyle(selectedPath.match);
            return (
              <div className="card p-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                    {Icon && <Icon size={20} className={color} />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[14px] text-slate-800">{selectedPath.title}</h3>
                    <p className="text-[11px] text-slate-400">{selectedPath.avgSalary} · {selectedPath.duration}</p>
                  </div>
                  <span className={`text-[13px] font-bold ${ms.text}`}>{selectedPath.match}% match</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  {/* Skills Gap */}
                  <div>
                    <p className="section-label mb-2.5">Required Skills</p>
                    <div className="space-y-2">
                      {selectedPath.requiredSkills.map(skill => {
                        const has = selectedPath.currentSkills.includes(skill);
                        return (
                          <div key={skill} className="flex items-center gap-2 text-[12.5px]">
                            {has
                              ? <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                              : <Circle size={14} className="text-slate-300 shrink-0" />}
                            <span className={has ? 'text-emerald-700 font-medium' : 'text-slate-600'}>{skill}</span>
                            {!has && (
                              <span className="ml-auto text-[10px] text-amber-600 font-semibold bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded-full">Gap</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target Companies */}
                  <div>
                    <p className="section-label mb-2.5">Target Companies</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedPath.companies.map(c => (
                        <span key={c} className="text-[11.5px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">{c}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Roadmap */}
                <div>
                  <p className="section-label mb-3 flex items-center gap-1.5">
                    <TrendingUp size={10} />Recommended Roadmap
                  </p>
                  <div className="flex items-start">
                    {selectedPath.roadmap.map((step, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center text-center">
                        <div className="flex items-center w-full">
                          {i !== 0 && <div className="flex-1 h-px bg-slate-200 mt-[-10px]" />}
                          <div className="w-6 h-6 rounded-full bg-[#1B3575] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                            {i + 1}
                          </div>
                          {i !== selectedPath.roadmap.length - 1 && <div className="flex-1 h-px bg-slate-200 mt-[-10px]" />}
                        </div>
                        <p className="text-[10.5px] text-slate-500 mt-2 px-1 leading-snug">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2.5 mt-5">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-[#1B3575] hover:bg-[#162c62] text-white text-[13px] font-semibold py-2.5 rounded-xl transition-colors">
                    View Full Roadmap <ChevronRight size={14} />
                  </button>
                  <button className="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 text-[13px] font-semibold rounded-xl transition-colors">
                    Save Path
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
