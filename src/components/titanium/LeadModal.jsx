import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { addAcademyLead } from '@/data/localDb';

export default function LeadModal({ open, onClose, route }) {
  const [form, setForm] = useState({ student_name: '', contact_info: '' });
  const [saving, setSaving] = useState(false); const [done, setDone] = useState(false);
  if (!open) return null;
  const submit = async e => { e.preventDefault(); setSaving(true); addAcademyLead({ ...form, current_level: route.level === 'zero' ? 'From 0' : 'Has Experience', target_platforms: route.platforms.join(', '), hardware_budget: route.budget, assigned_plan: route.plan }); await new Promise(r => setTimeout(r, 800)); setSaving(false); setDone(true); };
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="lead-title"><div className="w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-2xl">
    <div className="flex items-start justify-between"><div><p className="font-mono text-xs uppercase tracking-widest text-[#00a38f] dark:text-[#00F5D4]">Reserva gratuita</p><h3 id="lead-title" className="mt-2 text-2xl font-black">Hablemos de tu canal</h3></div><button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-[var(--border-color)]" aria-label="Cerrar"><X/></button></div>
    {done ? <div className="py-10 text-center"><CheckCircle2 className="mx-auto text-[#00bda7]" size={44}/><h4 className="mt-4 text-xl font-bold">Solicitud recibida</h4><p className="mt-2 text-[var(--text-muted)]">El equipo Titanium se pondrá en contacto contigo.</p><button onClick={onClose} className="mt-6 min-h-11 rounded-lg bg-[#00F5D4] px-6 font-bold text-[#071017]">Listo</button></div> : <form onSubmit={submit} className="mt-7 space-y-4"><label className="block text-sm font-bold">Nombre<input required value={form.student_name} onChange={e=>setForm({...form,student_name:e.target.value})} className="field mt-2"/></label><label className="block text-sm font-bold">WhatsApp o email<input required value={form.contact_info} onChange={e=>setForm({...form,contact_info:e.target.value})} className="field mt-2"/></label><button disabled={saving} className="min-h-12 w-full rounded-xl bg-[#00F5D4] font-extrabold text-[#071017] disabled:opacity-60">{saving ? 'Guardando…' : 'Confirmar asesoría'}</button></form>}
  </div></div>;
}
