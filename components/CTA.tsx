
import React from 'react';
import { MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const CTA: React.FC = () => {
  return (
    <section id="cta" className="py-12 sm:py-16 md:py-24 relative overflow-hidden w-full max-w-full">
      <div className="absolute inset-0 bg-rose-600 z-0"></div>
      <div className="absolute top-0 right-0 opacity-10 scale-150 rotate-12 pointer-events-none z-0 overflow-hidden w-full">
        <span className="font-title text-[10rem] sm:text-[15rem] md:text-[20rem] lg:text-[30rem] leading-none text-white select-none whitespace-nowrap">BURGER</span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center w-full max-w-full">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-title text-white mb-6 sm:mb-8 tracking-wide">
          ¿EL HAMBRE NO ESPERA? <br />
          <span className="text-zinc-900">NOSOTROS TAMPOCO.</span>
        </h2>
        <p className="text-rose-100 text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto font-medium">
          Haz tu pedido ahora mismo y recíbelo en la puerta de tu casa en menos de {BUSINESS_INFO.deliveryTime}. Garantía de frescura y sabor.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <button className="bg-zinc-950 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg md:text-xl flex items-center gap-3 transition-transform hover:scale-105 shadow-2xl">
            <MessageSquare className="text-rose-500" />
            PEDIR POR WHATSAPP
          </button>
          <div className="flex flex-col items-start">
            <span className="text-rose-900 text-sm font-bold uppercase tracking-widest">Atención Directa</span>
            <span className="text-white text-2xl font-title">{BUSINESS_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
