import products from '@data/products.json';
import { shop } from '@/shop';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  summary: string;
  description: string;
  // Food items use weight and ingredients. Clothing uses sizes. All three are optional.
  weight?: string;
  ingredients?: string[];
  sizes?: string;
  available: boolean;
};

const all: Product[] = products;

export function getProducts(): Product[] {
  return all;
}

export function getProduct(id: string): Product | undefined {
  return all.find((product) => product.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: shop.currency }).format(price);
}
