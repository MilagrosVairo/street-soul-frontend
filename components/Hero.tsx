
import React from 'react';
import { ArrowDownRight, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full max-w-full bg-black overflow-hidden flex items-center">
      <div className="absolute right-0 top-0 w-full lg:w-[60%] h-full z-0 hero-mask">
        <img 
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1200" 
          alt="Savage Burger" 
          className="w-full h-full object-cover grayscale-[40%] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 w-full max-w-full">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
            <div className="px-3 py-1 bg-rose-600/10 border border-rose-600/20 rounded text-rose-500 text-[9px] font-black uppercase tracking-[0.3em]">
              Crafted in the Streets
            </div>
            <div className="h-px w-12 bg-zinc-800"></div>
            <span className="text-zinc-500 text-[9px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
              <Globe size={10} /> Worldwide Flavor
            </span>
          </div>

          <h1 className="flex flex-col">
            <span className="font-title text-[clamp(4rem,15vw,10rem)] leading-[0.8] text-white">
              STREET
            </span>
            <div className="flex items-baseline gap-4 md:gap-8 -mt-2">
              <span className="font-title text-[clamp(4rem,15vw,10rem)] leading-[0.8] text-outline italic">
                CULTURE
              </span>
              <span className="font-title text-[clamp(2rem,6vw,4rem)] text-rose-600 leading-none">
                V.02
              </span>
            </div>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8 md:mt-16 items-end">
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed tracking-wide font-medium max-w-sm">
              Más que una hamburguesa, es una identidad. Blend premium de 180g, maduración exacta y el espíritu rebelde que nos define.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <a href="#cta" className="bg-rose-600 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(225,29,72,0.25)] hover:bg-rose-700 transition-all text-center">
                Order Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
