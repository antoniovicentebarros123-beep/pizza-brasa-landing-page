export type PizzaCategory = 'tradicionais' | 'especiais' | 'doces';

export interface Pizza {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  price: number; // valor em Kwanzas (AOA), sem formatação
  category: PizzaCategory;
  image: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
}

export interface CartItem {
  pizza: Pizza;
  quantity: number;
}

export type PaymentMethod = 'TPA' | 'Transferência Bancária' | 'Numerário (Cash)';

export interface CustomerInfo {
  name: string;
  phone: string;
  street: string;
  neighborhood: string;
  reference: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}

export interface Order {
  customer: CustomerInfo;
  items: CartItem[];
  total: number;
  createdAt: string;
}

export const CATEGORY_LABELS: Record<PizzaCategory, string> = {
  tradicionais: 'Tradicionais',
  especiais: 'Especiais da Casa',
  doces: 'Pizzas Doces',
};
