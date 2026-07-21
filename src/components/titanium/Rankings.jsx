import React, { useEffect, useMemo, useState } from 'react';
import { Crown, Medal, Award, TrendingUp, Eye, Clock } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const medal = {
  1: { grad: 'linear-gradient(135deg,#FFD700,#FFA94D)', glow: 'podium-gold-glow', Icon: Crown, badge: 'MVP Titanium', color: '#FFD700' },
  2: { grad: 'linear-gradient(135deg,#C0C0C0,#E8E8E8)', glow: '', Icon: Medal, badge: 'Plata', color: '#C0C0C0' },
  3: { grad: 'linear-gradient(135deg,#CD7F32,#A0522D)', glow: '', Icon: Award, badge: 'Bronce', color: '#CD7F32' },
};

export default function Rankings() {
  const [period, setPeriod] = useState('weekly');
  const [streamers, setStreamers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { base44.entities.Streamer.list('-created_date', 50).then(d => { setStreamers(d); setLoading(false); }); }, []);
  const ranked = useMemo(() => [...streamers].sort((a, b) => (b[`${period}_score`] || 0) - (a[`${period}_score`] || 0)).slice(0, 10), [streamers, period]);
  const top3 = ranked.slice(0, 3);
  const rest = ranked.slice(3, 10);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);
  const score = s => s ? (s[`${period}_score`] || 0) : 0;

  return <section id="ranking" className="section-shell">
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl"><p className="eyebrow">Leaderboard 03</p><h2>Ranking de Streamers Titanium</h2><p className="section-copy">El talento que lidera la red Titanium, medido por desempeño real cada semana y cada mes.</p></div>
      <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5" role="tablist" aria-label="Período del ranking">
        <button role="tab" aria-selected={period==='weekly'} onClick={()=>setPeriod('weekly')} className={`min-h-11 rounded-lg px-5 font-bold transition ${period==='weekly'?'bg-[#00F5D4] text-[#071017]':'text-[var(--text-muted)]'}`}>Ranking Semanal</button>
        <button role="tab" aria-selected={period==='monthly'} onClick={()=>setPeriod('monthly')} className={`min-h-11 rounded-lg px-5 font-bold transition ${period==='monthly'?'bg-[#7B2CBF] text-white':'text-[var(--text-muted)]'}`}>Ranking Mensual</button>
      </div>
    </div>

    {loading ? <div className="grid min-h-64 place-items-center"><div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[#00F5D4]"/></div> : (
      <>
        <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-3">
          {podiumOrder.map(s => {
            const place = top3.indexOf(s) + 1;
            const m = medal[place];
            return <div key={s.id} className={`podium-card ${place===1?'is-first':''} ${m.glow}`} style={{ background: m.grad, padding: 2, borderRadius: '1.25rem' }}>
              <div className="h-full rounded-[1.15rem] bg-[var(--bg-card)] p-5 text-center">
                <div className="flex items-center justify-center gap-2"><m.Icon size={22} style={{ color: m.color }} /><span className="rounded-full bg-[var(--bg-main)] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">{m.badge}</span></div>
                <div className="mx-auto mt-4 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-[#00F5D4] to-[#7B2CBF] text-2xl font-black text-[#071017]">{s.username.slice(0,2).toUpperCase()}</div>
                <h3 className="mt-4 text-xl font-black">@{s.username}</h3>
                <span aria-label={`Streaming on ${s.main_platform}`} className="mt-1 inline-block rounded-md border border-[var(--border-color)] px-2.5 py-1 font-mono text-[11px]">{s.main_platform}</span>
                <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg bg-[var(--bg-main)] p-2"><Clock size={14} className="mx-auto text-[var(--text-muted)]"/><p className="mt-1 font-bold">{(s.hours_watched||0).toLocaleString()}h</p></div>
                  <div className="rounded-lg bg-[var(--bg-main)] p-2"><Eye size={14} className="mx-auto text-[var(--text-muted)]"/><p className="mt-1 font-bold">{(s.peak_viewers||0).toLocaleString()}</p></div>
                  <div className="rounded-lg bg-[var(--bg-main)] p-2"><TrendingUp size={14} className="mx-auto text-[#00a38f]"/><p className="mt-1 font-bold text-[#00a38f] dark:text-[#00F5D4]">+{s.growth_pct||0}%</p></div>
                </div>
                <p className="mt-4 font-mono text-2xl font-black">{score(s).toLocaleString()}<span className="block text-[10px] font-normal uppercase tracking-widest text-[var(--text-muted)]">puntos</span></p>
              </div>
            </div>;
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="hidden grid-cols-[3rem_1fr_8rem_6rem_6rem_7rem] items-center gap-3 border-b border-[var(--border-color)] px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] sm:grid md:px-6"><span>#</span><span>Streamer</span><span>Plataforma</span><span>Horas</span><span>Pico</span><span>Crecimiento</span></div>
          {rest.map((s, i) => (
            <div key={s.id} className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-[var(--border-color)] px-5 py-3 last:border-0 sm:grid-cols-[3rem_1fr_8rem_6rem_6rem_7rem] md:px-6">
              <span className="font-mono text-lg font-black text-[var(--text-muted)]">{i+4}</span>
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#00F5D4] to-[#7B2CBF] text-sm font-black text-[#071017]">{s.username.slice(0,2).toUpperCase()}</span><span className="min-w-0 truncate font-bold">@{s.username}</span></div>
              <span aria-label={`Streaming on ${s.main_platform}`} className="hidden rounded-md border border-[var(--border-color)] px-2 py-1 text-center font-mono text-[11px] sm:block">{s.main_platform}</span>
              <span className="hidden font-mono text-sm sm:block">{(s.hours_watched||0).toLocaleString()}h</span>
              <span className="hidden font-mono text-sm sm:block">{(s.peak_viewers||0).toLocaleString()}</span>
              <span className="hidden font-mono text-sm font-bold text-[#00a38f] dark:text-[#00F5D4] sm:block">+{s.growth_pct||0}%</span>
              <span className="text-right font-mono text-sm text-[var(--text-muted)] sm:hidden">{(s.hours_watched||0)}h · +{s.growth_pct||0}%</span>
            </div>
          ))}
        </div>
      </>
    )}
  </section>;
}