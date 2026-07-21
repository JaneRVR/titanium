import React, { useState } from 'react';
import { X, CreditCard, Landmark, Bitcoin, Copy, CheckCircle2, Loader2, Upload, QrCode } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useCart, ARS_RATE } from '@/components/titanium/CartContext';

const tabs = [
  { id: 'mercadopago', label: 'Mercado Pago', icon: CreditCard },
  { id: 'transferencia', label: 'Transferencia', icon: Landmark },
  { id: 'binance', label: 'Binance', icon: Bitcoin },
];

export default function PaymentModal({ open, onClose, onDone }) {
  const { items, totalUSD, currency } = useCart();
  const [tab, setTab] = useState('mercadopago');
  const [card, setCard] = useState({ number: '', exp: '', cvv: '' });
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success

  if (!open) return null;

  const usdtAddr = 'TJt8Yk9Pz3qRmNx7vWd2LfA4bC6sH1eQr';
  const copyAddr = () => { navigator.clipboard?.writeText(usdtAddr); setCopied(true); setTimeout(() => setCopied(false), 1800); };

  const confirm = async () => {
    setStatus('loading');
    const amount = currency === 'ARS' ? totalUSD * ARS_RATE : totalUSD;
    await base44.entities.SimulatedOrder.create({
      item_details: items.map(i => ({ name: i.name, price: i.price, quantity: i.quantity })),
      total_amount: amount,
      currency,
      chosen_payment_method: tabs.find(t => t.id === tab).label,
      order_status: 'completed',
    });
    await new Promise(r => setTimeout(r, 2000));
    setStatus('success');
    setTimeout(() => { onDone(); setStatus('idle'); onClose(); }, 2600);
  };

  return <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="pay-title">
    <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">
      {status === 'success' ? (
        <div className="px-8 py-16 text-center">
          <CheckCircle2 className="mx-auto text-[#00bda7]" size={52} />
          <h3 className="mt-5 text-2xl font-black">¡Tu inscripción/pago ha sido procesado con éxito!</h3>
          <p className="mt-3 text-[var(--text-muted)]">Hemos registrado tu orden. El equipo Titanium confirmará los detalles por correo.</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between border-b border-[var(--border-color)] px-6 py-4">
            <h3 id="pay-title" className="text-xl font-black">Pasarela de pago</h3>
            <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-[var(--border-color)]" aria-label="Cerrar"><X size={18}/></button>
          </div>
          <div className="px-6 pt-5">
            <div className="flex gap-2 rounded-xl bg-[var(--bg-main)] p-1.5">
              {tabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold transition ${tab === t.id ? 'bg-[#00F5D4] text-[#071017]' : 'text-[var(--text-muted)]'}`}><t.icon size={16}/> <span className="hidden sm:inline">{t.label}</span></button>)}
            </div>
          </div>
          <div className="px-6 py-6">
            {tab === 'mercadopago' && (
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#00a38f] dark:text-[#00F5D4]">Pagar con Mercado Pago</p>
                <label className="block text-sm font-bold">Número de tarjeta<input value={card.number} onChange={e=>setCard({...card,number:e.target.value})} placeholder="1234 5678 9012 3456" className="field mt-2"/></label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-bold">Vencimiento<input value={card.exp} onChange={e=>setCard({...card,exp:e.target.value})} placeholder="MM/AA" className="field mt-2"/></label>
                  <label className="block text-sm font-bold">CVV<input value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value})} placeholder="123" className="field mt-2"/></label>
                </div>
              </div>
            )}
            {tab === 'transferencia' && (
              <div className="space-y-4 text-sm">
                <p className="font-mono text-xs uppercase tracking-widest text-[#00a38f] dark:text-[#00F5D4]">Transferencia Bancaria</p>
                <div className="rounded-xl border border-[var(--border-color)] p-4 leading-7">
                  <p><span className="text-[var(--text-muted)]">Banco:</span> Banco Titanium</p>
                  <p><span className="text-[var(--text-muted)]">CBU/CVU:</span> 0000003100000000000001</p>
                  <p><span className="text-[var(--text-muted)]">Alias:</span> titanium.agency.mp</p>
                </div>
                <label className="block font-bold">Subir Comprobante de Transferencia
                  <div className="mt-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[var(--border-color)] px-4">
                    <Upload size={18} className="text-[var(--text-muted)]"/>
                    <span className="text-[var(--text-muted)]">{file ? file.name : 'Selecciona un archivo…'}</span>
                    <input type="file" onChange={e=>setFile(e.target.files?.[0]||null)} className="hidden"/>
                  </div>
                </label>
              </div>
            )}
            {tab === 'binance' && (
              <div className="space-y-4 text-sm">
                <p className="font-mono text-xs uppercase tracking-widest text-[#00a38f] dark:text-[#00F5D4]">Binance Pay · Crypto</p>
                <div className="grid place-items-center rounded-xl border border-[var(--border-color)] py-6"><div className="grid h-28 w-28 place-items-center rounded-xl bg-[var(--bg-main)]"><QrCode size={80} className="text-[#7B2CBF]"/></div></div>
                <p><span className="text-[var(--text-muted)]">Binance Pay ID:</span> 884192037</p>
                <p><span className="text-[var(--text-muted)]">Red:</span> TRC-20 (USDT)</p>
                <div className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-3">
                  <code className="flex-1 break-all text-xs">{usdtAddr}</code>
                  <button onClick={copyAddr} className="grid h-10 w-10 place-items-center rounded-lg bg-[#7B2CBF]/15 text-[#7B2CBF]" aria-label="Copiar dirección">{copied ? <CheckCircle2 size={18}/> : <Copy size={18}/>}</button>
                </div>
              </div>
            )}
          </div>
          <div className="border-t border-[var(--border-color)] px-6 py-4">
            <div className="mb-4 flex items-center justify-between"><span className="text-[var(--text-muted)]">Total a pagar</span><span className="text-xl font-black">{currency === 'ARS' ? `$${(totalUSD*ARS_RATE).toLocaleString('es-AR')} ARS` : `$${totalUSD.toFixed(2)} USD`}</span></div>
            <button onClick={confirm} disabled={status==='loading'} className="min-h-12 w-full rounded-xl bg-[#00F5D4] font-extrabold text-[#071017] disabled:opacity-60 inline-flex items-center justify-center gap-2">{status==='loading' ? <><Loader2 className="animate-spin" size={18}/> Procesando…</> : 'Confirmar Pago'}</button>
          </div>
        </>
      )}
    </div>
  </div>;
}