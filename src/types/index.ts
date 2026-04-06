export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes?: string[];
  description?: string;
  badge?: string;
  collection?: string;
  fit?: string;
  material?: string;
  note?: string;
  details?: string[];
  cta?: string;
}

export interface CartItem extends Product {
  quantity: number;
  size?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  note?: string;
}

export interface Print {
  id: string;
  name: string;
  image: string;
  price: number;
  subtitle?: string;
}

export interface Magazine {
  id: string;
  title: string;
  image: string;
  issue?: string;
  excerpt?: string;
}

export interface UGCPhoto {
  id: string;
  image: string;
  username?: string;
}

export interface EditorialStory {
  id: string;
  title: string;
  image: string;
  tag: string;
  kicker: string;
  description: string;
}
