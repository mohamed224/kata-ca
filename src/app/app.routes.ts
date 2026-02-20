import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/products/components/product-list.component')
        .then(m => m.ProductListComponent)
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/components/cart.component')
        .then(m => m.CartComponent)
  }
];
