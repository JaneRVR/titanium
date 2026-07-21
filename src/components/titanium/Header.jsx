import React from 'react';
import { Moon, Sun, ShoppingCart } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { useCart } from '@/components/titanium/CartContext';

const logo = 'https://media.base44.com/images/public/user_6a561c4fe266373671425d58/0561c2512_image.png';
export default function Header({ theme, onToggle }) {
  const { count, openCart } = useCart();
  return <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
    <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[var(--border-color)] bg-[color:var(--glass)] px-4 py-2.5 backdrop-blur-xl md:px-6" aria-label="Navegación principal">
      <a href="#inicio" className="flex min-h-11 items-center gap-3">
        <Image src={logo} alt="Logotipo de Titanium Agency" className="h-10 w-10" fittingType="fit"/>
        <span className="hidden font-black leading-none tracking-tight sm:block">
          <span className="block text-base">TITANIUM</span>
          <span className="block text-[10px] tracking-[.32em] text-[#00a38f] dark:text-[#00F5D4]">AGENCY</span>
        </span>
      </a>
      <div className="hidden items-center gap-7 text-sm font-semibold text-[var(--text-muted)] md:flex">
        <a href="#nosotros" className="hover:text-[var(--text-main)]">Nosotros</a>
        <a href="#academia" className="hover:text-[var(--text-main)]">Academia</a>
        <a href="#talento" className="hover:text-[var(--text-main)]">Talento</a>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={openCart} className="relative grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] transition hover:border-[#00F5D4]" aria-label={`Abrir carrito, ${count} items`}>
          <ShoppingCart size={19}/>
          {count > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#7B2CBF] px-1 font-mono text-[10px] font-bold text-white">{count}</span>}
        </button>
        <button onClick={onToggle} className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] transition hover:border-[#00F5D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F5D4]" aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button>
      </div>
    </nav>
  </header>;
}