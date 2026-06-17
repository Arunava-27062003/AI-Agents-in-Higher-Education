import React, { useState } from 'react';
import {
  Star, Clock, CheckCircle2, Calendar, BarChart2, X, ChevronRight,
  Target, Users, Award,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { mentors, mentorSessions, mentorProgress } from '../data/mockData';

const avatarBg = { PC: '#7C3AED', SD: '#2563EB', AR: '#DB2777', KS: '#059669' };

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0D1B3E] text-white rounded-lg px-3 py-2 shadow-xl text-[12px]">
      <p className="font-semibold text-gold-400 mb-0.5">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-bold text-white">{p.value}</span></p>
      ))}
    </div>
  );
};

export default function Mentorship() {
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [bookingMentor, setBookingMentor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    if (!selectedSlot) return;
    setBooked(true);
    setTimeout(() => { setBooked(false); setBookingMentor(null); setSelectedSlot(null); }, 2200);
  };

  return (
    <div className="p-6 space-y-5">

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: <CheckCircle2 size={16} className="text-emerald-600" />, bg: 'bg-emerald-50', value: '10', label: 'Sessions Completed' },
          { icon: <Users size={16} className="text-[#1B3575]" />, bg: 'bg-blue-50', value: '3', label: 'Mentors Connected' },
          { icon: <Target size={16} className="text-amber-600" />, bg: 'bg-amber-50', value: '15', label: 'Goals Achieved' },
        ].map(({ icon, bg, value, label }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shrink-0`}>{icon}</div>
            <div>
              <p className="text-[22px] font-bold text-slate-900 leading-none tabular-nums">{value}</p>
              <p className="text-[11.5px] text-slate-400 mt-0.5 leading-tight">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Mentor Cards ── */}
      <div className="card p-5">
        <h2 className="text-[14px] font-bold text-slate-800 mb-4">Faculty Mentors</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {mentors.map(mentor => {
            const isOpen = selectedMentor?.id === mentor.id;
            return (
              <div
                key={mentor.id}
                className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 card-hover
                  ${isOpen ? 'border-[#1B3575]/30 bg-blue-50/40 shadow-sm' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
                onClick={() => setSelectedMentor(isOpen ? null : mentor)}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-11 h-11 rounded-xl text-white flex items-center justify-center font-bold text-[12px] shrink-0"
                    style={{ background: avatarBg[mentor.avatar] || '#1B3575' }}
                  >{mentor.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-[13px] text-slate-800 leading-tight">{mentor.name}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{mentor.specialization}</p>
                      </div>
                      <div className="flex items-center gap-1 text-[12px] font-bold text-amber-500 shrink-0">
                        <Star size={11} fill="currentColor" />{mentor.rating}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10.5px] text-slate-400 flex items-center gap-1">
                        <BarChart2 size={10} />{mentor.sessions} sessions
                      </span>
                      <span className="text-[10.5px] text-emerald-600 font-medium flex items-center gap-1">
                        <Clock size={10} />{mentor.nextSlot}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {mentor.tags.map(t => (
                        <span key={t} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-blue-100">
                    <p className="text-[12.5px] text-slate-600 leading-relaxed mb-3">{mentor.bio}</p>
                    <p className="section-label mb-2">Available Slots</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {mentor.availability.map(slot => (
                        <span key={slot} className="text-[11.5px] bg-white border border-slate-200 text-slate-600 px-2.5 py-1 rounded-lg">{slot}</span>
                      ))}
                    </div>
                    <button
                      className="w-full flex items-center justify-center gap-2 bg-[#1B3575] hover:bg-[#162c62] text-white text-[13px] font-semibold py-2.5 rounded-xl transition-colors"
                      onClick={e => { e.stopPropagation(); setBookingMentor(mentor); }}
                    >
                      <Calendar size={14} />Book a Session
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Session History ── */}
      <div className="card p-5">
        <h2 className="text-[14px] font-bold text-slate-800 mb-4">Session History</h2>
        <div className="space-y-2">
          {mentorSessions.map((s, i) => (
            <div key={i} className={`flex items-center gap-4 p-3.5 rounded-xl border ${s.status === 'Upcoming' ? 'bg-blue-50/60 border-blue-100' : 'bg-slate-50 border-slate-100'}`}>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.status === 'Upcoming' ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white'}`}>
                {s.status === 'Upcoming' ? <Clock size={15} /> : <CheckCircle2 size={15} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[13px] text-slate-800 leading-tight">{s.topic}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{s.mentor} · {s.date}</p>
              </div>
              <div className="text-right shrink-0">
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${s.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {s.status}
                </span>
                {s.rating && (
                  <div className="flex items-center justify-end gap-0.5 mt-1.5">
                    {[...Array(s.rating)].map((_, j) => <Star key={j} size={9} className="text-amber-400" fill="currentColor" />)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Progress Chart ── */}
      <div className="card p-5">
        <div className="mb-1">
          <h2 className="text-[14px] font-bold text-slate-800">Progress Tracker</h2>
          <p className="text-[11.5px] text-slate-400 mt-0.5">Monthly sessions attended and goals completed</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={mentorProgress} margin={{ top: 12, right: 12, left: -22, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'Plus Jakarta Sans' }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'Plus Jakarta Sans', color: '#64748b' }} />
            <Bar dataKey="sessions" name="Sessions" fill="#1B3575" radius={[4, 4, 0, 0]} />
            <Bar dataKey="goalsAchieved" name="Goals Achieved" fill="#C9A030" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Booking Modal ── */}
      {bookingMentor && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[15px] font-bold text-slate-900">Book a Session</h3>
              <button onClick={() => { setBookingMentor(null); setSelectedSlot(null); setBooked(false); }}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-500 transition-colors">
                <X size={15} />
              </button>
            </div>
            <div className="flex items-center gap-3 mb-5 p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-10 h-10 rounded-xl text-white flex items-center justify-center font-bold text-[12px] shrink-0"
                style={{ background: avatarBg[bookingMentor.avatar] }}>
                {bookingMentor.avatar}
              </div>
              <div>
                <p className="font-bold text-[13px] text-slate-800">{bookingMentor.name}</p>
                <p className="text-[11px] text-slate-400">{bookingMentor.specialization}</p>
              </div>
            </div>
            <p className="section-label mb-2.5">Select a Time Slot</p>
            <div className="space-y-2 mb-5">
              {bookingMentor.availability.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-[13px] transition-all ${
                    selectedSlot === slot
                      ? 'border-[#1B3575] bg-blue-50/60 text-slate-900 font-semibold'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <span>{slot}</span>
                  {selectedSlot === slot && <CheckCircle2 size={15} className="text-[#1B3575]" />}
                </button>
              ))}
            </div>
            {booked ? (
              <div className="flex items-center justify-center gap-2 py-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-700 font-semibold text-[13px]">
                <CheckCircle2 size={15} />Session Booked Successfully!
              </div>
            ) : (
              <button
                onClick={handleBook}
                disabled={!selectedSlot}
                className="w-full flex items-center justify-center gap-2 bg-[#1B3575] hover:bg-[#162c62] disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold text-[13px] py-3 rounded-xl transition-colors"
              >
                Confirm Booking <ChevronRight size={15} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
