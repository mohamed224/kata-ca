import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 14, productName: 'Apple - Fuji', price: 4.37, quantity: 3, isImported: true, category: 'Food' },
    { id: 7, productName: 'Cheese - Goat', price: 3.81, quantity: 1, isImported: false, category: 'Food' },
    { id: 5, productName: 'Asperin', price: 6.85, quantity: 3, isImported: false, category: 'Medecine' },
    { id: 3, productName: 'The Stranger in the Lifeboat', price: 16.38, quantity: 7, isImported: true, category: 'Books' },
    { id: 16, productName: 'USB Flash Drive 64GB', price: 9.18, quantity: 8, isImported: true, category: 'Electric' },
    { id: 4, productName: 'Dior sauvage 100ml', price: 73.58, quantity: 6, isImported: false, category: 'Parfum' }
  ];

  getProducts() {
    return of(this.products);
  }
}
