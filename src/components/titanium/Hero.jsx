import React from 'react';
import { ArrowRight, Radio } from 'lucide-react';
import { Image } from '@/components/ui/image';

const logo = 'https://media.base44.com/images/public/user_6a561c4fe266373671425d58/0561c2512_image.png';
export default function Hero() {
  return <section id="inicio" className="relative overflow-hidden px-4 pb-20 pt-36 md:pb-28 md:pt-48">
    <div className="orb orb-one"/><div className="orb orb-two"/>
    <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
      <div className="lg:col-span-8"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F5D4]/30 bg-[#00F5D4]/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[.18em] text-[#00a38f] dark:text-[#00F5D4]"><Radio size={14}/> Academia multiplataforma</div>
        <h1 className="max-w-5xl text-5xl font-black leading-[.98] tracking-[-.05em] sm:text-6xl lg:text-8xl">Entrena y Transmite como un <span className="gradient-text">Profesional</span> con Titanium Agency</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--text-muted)] md:text-xl">Llevamos tu canal al siguiente nivel desde cero. Optimización multiplataforma, asesoría técnica y representación comercial con infraestructura costo-amigable.</p>
        <a href="#academia" className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#00F5D4] px-6 font-extrabold text-[#071017] shadow-[0_0_35px_rgba(0,245,212,.25)] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F5D4]">Calibrar mi ruta <ArrowRight size={19}/></a>
      </div>
      <div className="viewfinder relative mx-auto w-full max-w-sm lg:col-span-4"><div className="rounded-3xl border border-[var(--border-color)] bg-white p-7 shadow-2xl"><Image src={logo} alt="Emblema de Titanium Agency, una guerrera con lanza y escudo" className="aspect-square w-full" fittingType="fit"/></div></div>
    </div>
  </section>;
}