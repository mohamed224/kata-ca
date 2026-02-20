import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';
import { calculateTaxes, calculateTTC } from '../utils/tax.util';

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSignal = signal<CartItem[]>([]);

  items = this.itemsSignal.asReadonly();

  itemCount = computed(() =>
    this.items().reduce((sum, i) => sum + i.quantity, 0)
  );

  totalTTC = computed(() =>
    this.items().reduce((sum, i) => sum + i.totalPriceTTC, 0)
  );

  addToCart(product: Product, quantity: number) {
    const items = this.itemsSignal();

    const existing = items.find(i => i.product.id === product.id);

    const unitTax = calculateTaxes(product);
    const unitTTC = calculateTTC(product);

    if (existing) {
      existing.quantity += quantity;
      existing.totalTaxes = existing.quantity * unitTax;
      existing.totalPriceTTC = existing.quantity * unitTTC;
      this.itemsSignal.set([...items]);
      return;
    }

    this.itemsSignal.update(list => [
      ...list,
      {
        product,
        quantity,
        unitTax,
        unitPriceTTC: unitTTC,
        totalTaxes: unitTax * quantity,
        totalPriceTTC: unitTTC * quantity
      }
    ]);
  }

  removeItem(id: number) {
    this.itemsSignal.update(items =>
      items.filter(i => i.product.id !== id)
    );
  }

  clear() {
    this.itemsSignal.set([]);
  }
}
