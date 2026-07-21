import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import StreamerCard from '@/components/titanium/StreamerCard';

const filters=['All','Twitch','YouTube','Kick','TikTok'];
export default function Catalog(){
  const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[query,setQuery]=useState(''),[filter,setFilter]=useState('All');
  useEffect(()=>{base44.entities.Streamer.list('-created_date',50).then(data=>{setItems(data);setLoading(false);});},[]);
  const shown=useMemo(()=>items.filter(s=>(filter==='All'||s.main_platform===filter)&&(`${s.username} ${(s.tags||[]).join(' ')}`.toLowerCase().includes(query.toLowerCase()))),[items,filter,query]);
  return <section id="talento" className="section-shell"><div className="mb-10 max-w-3xl"><p className="eyebrow">Talent spectrum 02</p><h2>Catálogo de Streamers Representados</h2><p className="section-copy">Talento formado bajo la metodología de alto rendimiento de Titanium.</p></div>
    <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 lg:flex-row lg:items-center lg:justify-between"><label className="relative block lg:w-96"><Search className="absolute left-4 top-3.5 text-[var(--text-muted)]" size={18}/><span className="sr-only">Buscar streamers</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por usuario o tag…" className="field pl-11"/></label><div className="flex gap-2 overflow-x-auto pb-1">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`filter-button ${filter===f?'is-active':''}`}>{f==='All'?'Todos':f}</button>)}</div></div>
    {loading?<div className="grid min-h-64 place-items-center"><div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--border-color)] border-t-[#00F5D4]"/></div>:shown.length?<div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{shown.map(s=><StreamerCard key={s.id} streamer={s}/>)}</div>:<div className="mt-8 rounded-2xl border border-dashed border-[var(--border-color)] p-16 text-center text-[var(--text-muted)]">No encontramos talento con esos filtros.</div>}
  </section>;
}