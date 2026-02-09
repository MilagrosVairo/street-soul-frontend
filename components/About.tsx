
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="history" className="py-16 sm:py-24 md:py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 w-full max-w-full">
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-6 relative group">
            <div className="absolute -top-4 -left-4 w-16 sm:w-24 h-16 sm:h-24 border-t-2 border-l-2 border-rose-600 z-20"></div>
            <div className="aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-1000">
              <img 
                src="./images/amirali-mirhashemian-jh5XyK4Rr3Y-unsplash.jpg" 
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all"
                alt="Street Soul Burger"
              />
            </div>
            <div className="absolute -bottom-4 sm:-bottom-8 -right-4 sm:-right-8 bg-zinc-900 p-6 sm:p-10 hidden sm:block">
               <h4 className="font-title text-3xl sm:text-4xl md:text-5xl text-white leading-none mb-2">CALIDAD</h4>
               <h4 className="font-title text-3xl sm:text-4xl md:text-5xl text-rose-600 leading-none mb-3">PREMIUM</h4>
               <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-zinc-500">100% Artesanal</p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:pl-16 mt-12 lg:mt-0">
            <header className="mb-12">
              <span className="text-rose-600 font-bold tracking-[0.4em] text-[9px] uppercase block mb-6">Our Philosophy</span>
              <h2 className="font-title text-[clamp(3rem,8vw,6rem)] leading-[0.9] text-white tracking-tighter mb-8">
                THE SOUL <br/> 
                <span className="text-outline">OF THE STREET</span>
              </h2>
            </header>
            <div className="space-y-10">
              <p className="text-zinc-500 text-lg leading-relaxed font-medium">
                No vinimos a competir, vinimos a redefinir. Cada hamburguesa es un manifiesto de sabor, técnica y cultura urbana.
              </p>
              <div className="flex flex-wrap items-center gap-6 sm:gap-10 mt-8 sm:mt-12">
                <div>
                  <span className="block font-title text-3xl sm:text-4xl text-white">100%</span>
                  <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Handmade</span>
                </div>
                <div className="w-px h-10 bg-zinc-800"></div>
                <div>
                  <span className="block font-title text-3xl sm:text-4xl text-white">0%</span>
                  <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Additives</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
