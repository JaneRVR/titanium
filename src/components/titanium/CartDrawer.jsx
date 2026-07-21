import React, { useState } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2, CreditCard } from 'lucide-react';
import { useCart, ARS_RATE } from '@/components/titanium/CartContext';
import PaymentModal from '@/components/titanium/PaymentModal';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, clear, count, totalUSD, currency, setCurrency } = useCart();
  const [payOpen, setPayOpen] = useState(false);
  const fmt = (usd) => currency === 'ARS' ? `$${(usd*ARS_RATE).toLocaleString('es-AR')} ARS` : `$${usd.toFixed(2)} USD`;
  return (
    <>
      <div className={`fixed inset-0 z-[60] bg-black/60 transition-opacity ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={closeCart} aria-hidden={!isOpen}/>
      <aside className={`fixed right-0 top-0 z-[65] flex h-full w-full max-w-md flex-col border-l border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} role="dialog" aria-label="Carrito de compras" aria-hidden={!isOpen}>
        <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
          <h3 className="flex items-center gap-2 text-lg font-black"><ShoppingCart size={20}/> Carrito <span className="font-mono text-sm text-[var(--text-muted)]">({count})</span></h3>
          <button onClick={closeCart} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-[var(--border-color)]" aria-label="Cerrar carrito"><X size={18}/></button>
        </div>
        <div className="flex items-center gap-2 px-5 py-3 text-sm">
          <span className="text-[var(--text-muted)]">Moneda:</span>
          <button onClick={()=>setCurrency('USD')} className={`rounded-lg px-3 py-1 font-bold ${currency==='USD'?'bg-[#00F5D4] text-[#071017]':'border border-[var(--border-color)]'}`}>USD</button>
          <button onClick={()=>setCurrency('ARS')} className={`rounded-lg px-3 py-1 font-bold ${currency==='ARS'?'bg-[#00F5D4] text-[#071017]':'border border-[var(--border-color)]'}`}>ARS</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? <p className="mt-16 text-center text-[var(--text-muted)]">Tu carrito está vacío.<br/>Agrega un plan de entrenamiento o un patrocinio.</p> : (
            <ul className="space-y-4">
              {items.map(it => <li key={it.id} className="rounded-xl border border-[var(--border-color)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="font-bold">{it.name}</p><p className="mt-1 font-mono text-sm text-[#00a38f] dark:text-[#00F5D4]">{fmt(it.price)}</p></div>
                  <button onClick={()=>removeItem(it.id)} className="grid h-9 w-9 place-items-center rounded-lg text-[var(--text-muted)] hover:text-[#ff6b6b]" aria-label={`Quitar ${it.name}`}><Trash2 size={16}/></button>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <button onClick={()=>updateQty(it.id, it.quantity-1)} className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border-color)]" aria-label="Restar"><Minus size={14}/></button>
                  <span className="min-w-8 text-center font-mono font-bold">{it.quantity}</span>
                  <button onClick={()=>updateQty(it.id, it.quantity+1)} className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border-color)]" aria-label="Sumar"><Plus size={14}/></button>
                  <span className="ml-auto font-bold">{fmt(it.price*it.quantity)}</span>
                </div>
              </li>)}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-[var(--border-color)] px-5 py-4">
            <div className="mb-4 flex items-center justify-between"><span className="text-[var(--text-muted)]">Total</span><span className="text-2xl font-black">{fmt(totalUSD)}</span></div>
            <button onClick={()=>setPayOpen(true)} className="min-h-12 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00F5D4] font-extrabold text-[#071017]"><CreditCard size={18}/> Proceder al Pago</button>
            <button onClick={clear} className="mt-2 w-full text-center text-sm text-[var(--text-muted)] hover:text-[var(--text-main)]">Vaciar carrito</button>
          </div>
        )}
      </aside>
      <PaymentModal open={payOpen} onClose={()=>setPayOpen(false)} onDone={clear}/>
    </>
  );
}