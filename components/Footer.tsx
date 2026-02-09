
import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 pt-20 pb-10 border-t border-zinc-900 w-full max-w-full overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 w-full max-w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-title text-3xl tracking-wider text-rose-600">STREET</span>
              <span className="font-title text-3xl tracking-wider text-white">SOUL</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Cocinando con pasión desde el corazón de la ciudad. Hamburguesas artesanales diseñadas para los paladares más exigentes.
            </p>
            <div className="flex gap-4">
              <a href={BUSINESS_INFO.social.instagram} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-rose-600 transition-all">
                <Instagram size={20} />
              </a>
              <a href={BUSINESS_INFO.social.facebook} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-rose-600 transition-all">
                <Facebook size={20} />
              </a>
              <a href={BUSINESS_INFO.social.twitter} className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-rose-600 transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Menú</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-rose-500 transition-colors">Clásicas</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Especiales</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Veganas</a></li>
              <li><a href="#" className="hover:text-rose-500 transition-colors">Acompañantes</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contacto</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-rose-600 shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-rose-600 shrink-0" />
                <span>{BUSINESS_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-rose-600 shrink-0" />
                <span>{BUSINESS_INFO.openingHours}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-zinc-500 text-sm mb-4">Únete para recibir ofertas secretas.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-600"
              />
              <button className="bg-rose-600 text-white font-bold py-3 rounded-xl hover:bg-rose-700 transition-colors">
                SUSCRIBIRME
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col gap-1 items-center md:items-start">
            <p className="text-zinc-600 text-xs">
              © 2026 Street Soul Burgers. Todos los derechos reservados.
            </p>
            <p className="text-zinc-700 text-xs">
              Desarrollado por <span className="text-rose-600 font-semibold">Milagros Viaro</span>
            </p>
          </div>
          <div className="flex gap-6 text-xs text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
