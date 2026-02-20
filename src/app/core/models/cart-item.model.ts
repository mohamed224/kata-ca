import { Product } from "./product.model";

export interface CartItem {
    product: Product;
    quantity: number;
    unitTax: number;
    unitPriceTTC: number;
    totalTaxes: number;
    totalPriceTTC: number;
  }