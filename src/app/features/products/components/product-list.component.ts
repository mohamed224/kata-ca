import { Component, inject, signal, computed } from '@angular/core';

import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { calculateTTC } from '../../../core/utils/tax.util';
import { CurrencyPipe } from '@angular/common';

@Component({
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  private productService = inject(ProductService);
  private cart = inject(CartService);

  selectedCategory = signal<string>('ALL');

  products = toSignal(this.productService.getProducts(), { initialValue: [] });

  categories = computed(() =>
    ['ALL', ...new Set(this.products().map(p => p.category))]
  );

  filteredProducts = computed(() => {
    if (this.selectedCategory() === 'ALL') return this.products();
    return this.products().filter(p => p.category === this.selectedCategory());
  });

  quantities: Record<number, number> = {};

  getTTC = calculateTTC;

  add(product: any) {
    const qty = this.quantities[product.id] || 1;
    this.cart.addToCart(product, qty);
  }
}
