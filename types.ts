
import React from 'react';

export interface BurgerProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}