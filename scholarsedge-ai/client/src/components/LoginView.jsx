import { useState } from 'react'
import { GraduationCap, User, BookOpen, ChevronDown } from 'lucide-react'

const STUDENTS = {
  1: {
    name: 'Arjun Sharma',
    rollNo: '10601223021',
    marks: 'Math: 45 · Physics: 38 · English: 72',
    statusColor: '#EF4444',
    status: 'At Risk',
  },
  2: {
    name: 'Priya Das',
    rollNo: '10601223022',
    marks: 'Math: 82 · Physics: 78 · English: 90',
    statusColor: '#10B981',
    status: 'Excellent',
  },
  3: {
    name: 'Ravi Kumar',
    rollNo: '10601223023',
    marks: 'Math: 55 · Physics: 62 · English: 48',
    statusColor: '#F59E0B',
    status: 'Needs Help',
  },
}

export default function LoginView({ onLogin }) {
  const [selectedStudent, setSelectedStudent] = useState('1')

  const s = STUDENTS[selectedStudent]

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: 'radial-gradient(ellipse at 30% 20%, #1B3575 0%, #0D1B3E 65%)' }}
    >
      {/* Header */}
      <div className="text-center mb-10">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl"
          style={{ background: '#C9A030' }}
        >
          <GraduationCap size={30} className="text-[#0D1B3E]" strokeWidth={2.5} />
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">ScholarsEdge</h1>
        <p
          className="text-xs mt-1.5 font-bold uppercase tracking-[0.2em]"
          style={{ color: '#C9A030' }}
        >
          IEMCRP · Student Intelligence Module
        </p>
        <p className="text-white/20 text-xs mt-2">Powered by Claude AI · claude-sonnet-4-6</p>
      </div>

      {/* Cards */}
      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Student Card */}
        <div
          className="rounded-2xl p-6 border border-white/10"
          style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(96,165,250,0.15)' }}
            >
              <User size={18} className="text-blue-300" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Student Login</p>
              <p className="text-white/30 text-xs">2nd Year · CSE Section A</p>
            </div>
          </div>

          <label className="text-white/40 text-[10px] font-bold uppercase tracking-[0.15em] block mb-1.5">
            Select Student
          </label>
          <div className="relative mb-4">
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full rounded-xl px-4 py-2.5 text-sm text-white appearance-none cursor-pointer focus:outline-none"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              {Object.entries(STUDENTS).map(([id, st]) => (
                <option key={id} value={id} style={{ background: '#1B3575' }}>
                  {st.name} — Roll: {st.rollNo}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
            />
          </div>

          {/* Preview */}
          <div
            className="rounded-xl p-3.5 mb-5 border border-white/10"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <div className="flex items-center justify-between mb-1">
              <p className="text-white text-xs font-bold">{s.name}</p>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: `${s.statusColor}22`, color: s.statusColor }}
              >
                {s.status}
              </span>
            </div>
            <p className="text-white/30 text-[11px] font-mono">{s.marks}</p>
          </div>

          <button
            onClick={() =>
              onLogin({ type: 'student', studentId: parseInt(selectedStudent), name: s.name })
            }
            className="w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: '#C9A030', color: '#0D1B3E' }}
          >
            Login as Student →
          </button>
        </div>

        {/* Teacher Card */}
        <div
          className="rounded-2xl p-6 border border-white/10"
          style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(167,139,250,0.15)' }}
            >
              <BookOpen size={18} className="text-purple-300" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Teacher Login</p>
              <p className="text-white/30 text-xs">Faculty · CSE Department</p>
            </div>
          </div>

          {/* Teacher Profile */}
          <div
            className="rounded-xl p-4 mb-5 border border-white/10"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 text-white"
                style={{ background: '#7C3AED' }}
              >
                SG
              </div>
              <div>
                <p className="text-white text-sm font-bold leading-tight">Dr. Sunita Ghosh</p>
                <p className="text-white/30 text-xs">Professor · CSE Dept.</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Math', 'Physics', 'English'].map((sub) => (
                <div
                  key={sub}
                  className="rounded-lg px-2 py-2 text-center border"
                  style={{
                    background: 'rgba(201,160,48,0.1)',
                    border: '1px solid rgba(201,160,48,0.2)',
                  }}
                >
                  <p className="text-[11px] font-bold" style={{ color: '#C9A030' }}>
                    {sub}
                  </p>
                  <p className="text-white/25 text-[9px]">Class 2A</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-3 px-3 py-2 rounded-xl" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <p className="text-red-300 text-[11px]">⚠️ <span className="font-bold">Physics avg: 59.3</span> — below passing threshold</p>
          </div>

          <button
            onClick={() => onLogin({ type: 'teacher', name: 'Dr. Sunita Ghosh' })}
            className="w-full py-3 rounded-xl font-bold text-sm border text-white transition-all hover:bg-white/10 active:scale-[0.98]"
            style={{ border: '1px solid rgba(255,255,255,0.2)' }}
          >
            Login as Teacher →
          </button>
        </div>
      </div>

      <p className="text-white/15 text-xs mt-8">
        Demo · Institute of Engineering &amp; Management · Kolkata · 2025–26
      </p>
    </div>
  )
}
