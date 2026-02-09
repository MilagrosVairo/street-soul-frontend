
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="benefits" className="py-16 sm:py-24 md:py-32 bg-[#0a0a0a] w-full max-w-full overflow-hidden">
      <div className="container max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="flex flex-col items-start group">
              <div className="mb-8 p-0 text-rose-700 opacity-80 group-hover:opacity-100 transition-opacity">
                {React.cloneElement(feature.icon as React.ReactElement<{ strokeWidth?: number }>, { strokeWidth: 1 })}
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-4">{feature.title}</h3>
              <p className="text-zinc-500 leading-relaxed text-[13px] font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
