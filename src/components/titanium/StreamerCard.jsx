import React from 'react';
import { ExternalLink, Moon, Radio, Plus } from 'lucide-react';
import { useCart } from '@/components/titanium/CartContext';

export default function StreamerCard({ streamer }) {
  const live=streamer.status==='Live';
  const { addItem } = useCart();
  const addSponsor=()=>addItem({ id:`sponsor-${streamer.id}`, name:`Patrocinio Premium · @${streamer.username}`, price:29 });
  return <article className="viewfinder group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#7B2CBF]">
    <div className="absolute -right-2 top-7 select-none text-5xl font-black text-[var(--text-main)] opacity-[.035]">{streamer.username}</div>
    <div className="relative flex items-center justify-between"><span className={`status-badge ${live?'live':'offline'}`}>{live?<Radio size={13}/>:<Moon size={13}/>} {live?'LIVE':'OFFLINE'}</span><span aria-label={`Streaming on ${streamer.main_platform}`} className="rounded-lg border border-[var(--border-color)] px-3 py-2 font-mono text-xs">{streamer.main_platform}</span></div>
    <div className="relative mt-9"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#00F5D4] to-[#7B2CBF] text-2xl font-black text-[#071017]">{streamer.username.slice(0,2).toUpperCase()}</div><h3 className="mt-5 text-2xl font-black">@{streamer.username}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-[var(--text-muted)]">{streamer.description}</p><div className="mt-5 flex flex-wrap gap-2">{(streamer.tags||[]).map(tag=><span key={tag} className="rounded-md bg-[var(--border-color)] px-2 py-1 font-mono text-[11px]">{tag}</span>)}</div><div className="mt-6 flex items-center gap-3"><a href={streamer.clip_url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 flex-1 items-center gap-2 font-bold text-[#00a38f] dark:text-[#00F5D4]">Ver canal <ExternalLink size={16}/></a><button onClick={addSponsor} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#7B2CBF] bg-[#7B2CBF]/10 px-3 font-bold text-[#7B2CBF]" aria-label={`Patrocinar a ${streamer.username}`}><Plus size={16}/> $29</button></div></div>
  </article>;
}