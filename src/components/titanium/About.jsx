import React from 'react';
import { Shield, Cpu, Radio, Users } from 'lucide-react';
import { Image } from '@/components/ui/image';

const logo = 'https://media.base44.com/images/public/user_6a561c4fe266373671425d58/0561c2512_image.png';
const pillars = [
  { icon: Cpu, title: 'Infraestructura profesional', copy: 'Estudios, OBS, audio y luz con estándares de broadcast, sin sobrecostos.', accent: '#00F5D4' },
  { icon: Radio, title: 'Multiplataforma', copy: 'Restream a Twitch, YouTube, Kick y TikTok desde una sola operación.', accent: '#2D8F91' },
  { icon: Shield, title: 'Representación comercial', copy: 'Patrocinios, marca personal y contratos gestionados por el sello Titanium.', accent: '#E3AC86' },
  { icon: Users, title: 'Academia de alto rendimiento', copy: 'Mentoría 1:1 y currículo medible desde tu primer directo hasta monetizar.', accent: '#B32578' },
];

export default function About() {
  return <section id="nosotros" className="section-shell">
    <div className="mb-12 max-w-3xl"><p className="eyebrow">Manifiesto 00</p><h2>El sello que forja talento digital</h2><p className="section-copy">Titanium Agency une la rigidez de la ingeniería de hardware con la energía de una transmisión en vivo. Formamos, equipamos y representamos a la próxima generación de creadores con una infraestructura costo-amigable.</p></div>
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="viewfinder relative mx-auto w-full max-w-sm lg:col-span-5">
        <div className="rounded-3xl border border-[var(--border-color)] bg-white p-8 shadow-2xl">
          <Image src={logo} alt="Emblema de Titanium Agency, guerrera con lanza y escudo" className="aspect-square w-full" fittingType="fit"/>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
        {pillars.map(p => <div key={p.title} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition hover:-translate-y-1">
          <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `${p.accent}1f`, color: p.accent }}><p.icon size={22}/></span>
          <h3 className="mt-5 text-lg font-black">{p.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{p.copy}</p>
        </div>)}
      </div>
    </div>
    <div className="mt-12 grid gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 sm:grid-cols-3 text-center">
      {[['120+', 'Creadores formados'],['8', 'Plataformas soportadas'],['3.4M', 'Horas transmitidas']].map(([n,l])=>(<div key={l}><p className="text-4xl font-black gradient-text">{n}</p><p className="mt-1 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">{l}</p></div>))}
    </div>
  </section>;
}