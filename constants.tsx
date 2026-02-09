import React from 'react';
import { Truck, Flame, ShoppingBag, Award } from 'lucide-react';
import { BurgerProduct, Feature } from './types';

export const BUSINESS_INFO = {
  name: 'Street Soul Burgers',
  tagline: 'Hamburguesería Artesanal',
  phone: '+598 99 123 456',
  phoneDisplay: '099 123 456',
  address: '18 de Julio 1234, Montevideo, Uruguay',
  email: 'info@streetsoul.uy',
  openingHours: 'Lun - Dom: 11:30 - 00:00',
  deliveryTime: '40 minutos',
  social: {
    instagram: '#',
    facebook: '#',
    twitter: '#'
  }
} as const;

export const MENU_ITEMS: BurgerProduct[] = [];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Carne Premium',
    description: 'Seleccionamos los mejores cortes para un blend único molido diariamente.',
    icon: <Flame className="w-8 h-8 text-rose-500" />
  },
  {
    id: 'f2',
    title: 'Pan Artesanal',
    description: 'Brioche horneado cada mañana con nuestra receta exclusiva y toque de mantequilla.',
    icon: <Award className="w-8 h-8 text-amber-500" />
  },
  {
    id: 'f3',
    title: 'Entrega Rápida',
    description: 'Tu pedido sale de cocina directo a tu puerta en tiempo récord para máxima frescura.',
    icon: <Truck className="w-8 h-8 text-rose-500" />
  },
  {
    id: 'f4',
    title: 'Ingredientes Locales',
    description: 'Apoyamos al comercio local comprando vegetales frescos de temporada.',
    icon: <ShoppingBag className="w-8 h-8 text-amber-500" />
  }
];
