import { Product } from '../models/product.model';

export function roundTax(value: number): number {
  return Math.ceil(value * 20) / 20;
}

export function getBaseTaxRate(category: string): number {
  if (category === 'Food' || category === 'Medecine') return 0;
  if (category === 'Books') return 10;
  return 20;
}

export function calculateTaxes(product: Product): number {
  let taxRate = getBaseTaxRate(product.category);

  if (product.isImported) {
    taxRate += 5;
  }

  const tax = (product.price * taxRate) / 100;
  return roundTax(tax);
}

export function calculateTTC(product: Product): number {
  return product.price + calculateTaxes(product);
}
