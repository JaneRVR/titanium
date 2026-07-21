import React, { useEffect, useState } from 'react';
import Header from '@/components/titanium/Header';
import Hero from '@/components/titanium/Hero';
import Calculator from '@/components/titanium/Calculator';
import About from '@/components/titanium/About';
import Catalog from '@/components/titanium/Catalog';
import Rankings from '@/components/titanium/Rankings';
import Footer from '@/components/titanium/Footer';
import { CartProvider } from '@/components/titanium/CartContext';
import CartDrawer from '@/components/titanium/CartDrawer';

export default function Home(){
  const [theme,setTheme]=useState(()=>localStorage.getItem('titanium-theme')||'dark');
  useEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.classList.toggle('dark',theme==='dark');localStorage.setItem('titanium-theme',theme);},[theme]);
  return <CartProvider><div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-300"><Header theme={theme} onToggle={()=>setTheme(t=>t==='dark'?'light':'dark')}/><main><Hero/><Calculator/><About/><Catalog/><Rankings/></main><Footer/><CartDrawer/></div></CartProvider>;
}