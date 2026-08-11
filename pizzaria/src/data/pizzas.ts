import { Pizza } from '@/types';

/**
 * Cardápio fictício da Pizza Brasa — usado como demonstração/portfolio.
 * As imagens usam Unsplash Source apenas para efeitos de demonstração;
 * substituir por fotografias próprias da pizzaria em produção.
 */
export const pizzas: Pizza[] = [
  // Tradicionais
  {
    id: 'trad-margherita',
    name: 'Margherita Clássica',
    description: 'Molho de tomate fresco, mozzarella de búfala, manjericão e um fio de azeite extra virgem.',
    ingredients: ['Molho de tomate', 'Mozzarella', 'Manjericão fresco', 'Azeite extra virgem'],
    price: 6500,
    category: 'tradicionais',
    image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?q=80&w=800&auto=format&fit=crop',
    popular: true,
    vegetarian: true,
  },
  {
    id: 'trad-fiambre',
    name: 'Fiambre & Queijo',
    description: 'A favorita da família — fiambre selecionado, mozzarella derretida e orégãos.',
    ingredients: ['Molho de tomate', 'Fiambre', 'Mozzarella', 'Orégãos'],
    price: 6000,
    category: 'tradicionais',
    image: 'https://images.unsplash.com/photo-1600628421055-4d30de868b8f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'trad-pepperoni',
    name: 'Pepperoni Especial',
    description: 'Generosas fatias de pepperoni picante sobre um mar de mozzarella derretida.',
    ingredients: ['Molho de tomate', 'Pepperoni', 'Mozzarella', 'Orégãos'],
    price: 7000,
    category: 'tradicionais',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
    popular: true,
    spicy: true,
  },
  {
    id: 'trad-quatro-queijos',
    name: 'Quatro Queijos',
    description: 'Mozzarella, gorgonzola, parmesão e queijo da ilha numa combinação irresistível.',
    ingredients: ['Mozzarella', 'Gorgonzola', 'Parmesão', 'Queijo da ilha'],
    price: 7500,
    category: 'tradicionais',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=800&auto=format&fit=crop',
    vegetarian: true,
  },

  // Especiais
  {
    id: 'esp-brasa-suprema',
    name: 'Brasa Suprema',
    description: 'A nossa assinatura: carne picada temperada, chouriço, pimentos grelhados, cebola caramelizada e mozzarella.',
    ingredients: ['Carne picada', 'Chouriço', 'Pimentos grelhados', 'Cebola caramelizada', 'Mozzarella'],
    price: 8500,
    category: 'especiais',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
    popular: true,
    spicy: true,
  },
  {
    id: 'esp-frango-piri',
    name: 'Frango Piri-Piri',
    description: 'Frango grelhado desfiado, molho piri-piri caseiro, pimentos e mozzarella.',
    ingredients: ['Frango grelhado', 'Molho piri-piri', 'Pimentos', 'Mozzarella', 'Coentros'],
    price: 8000,
    category: 'especiais',
    image: 'https://images.unsplash.com/photo-1552539618-7eec9b4d1796?q=80&w=800&auto=format&fit=crop',
    spicy: true,
  },
  {
    id: 'esp-camarao',
    name: 'Camarão da Costa',
    description: 'Camarão fresco salteado em alho, molho de tomate ligeiro, rúcula e lascas de parmesão.',
    ingredients: ['Camarão', 'Alho', 'Molho de tomate', 'Rúcula', 'Parmesão'],
    price: 9500,
    category: 'especiais',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'esp-vegetariana',
    name: 'Horta da Brasa',
    description: 'Cogumelos, pimentos, milho, azeitonas, cebola roxa e mozzarella — 100% vegetariana.',
    ingredients: ['Cogumelos', 'Pimentos', 'Milho', 'Azeitonas', 'Cebola roxa', 'Mozzarella'],
    price: 7500,
    category: 'especiais',
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?q=80&w=800&auto=format&fit=crop',
    vegetarian: true,
  },

  // Doces
  {
    id: 'doce-nutella',
    name: 'Nutella & Morango',
    description: 'Massa fina crocante coberta com Nutella e fatias frescas de morango.',
    ingredients: ['Massa fina', 'Nutella', 'Morango fresco', 'Açúcar em pó'],
    price: 6500,
    category: 'doces',
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=800&auto=format&fit=crop',
    popular: true,
    vegetarian: true,
  },
  {
    id: 'doce-banana',
    name: 'Banana & Canela',
    description: 'Banana caramelizada, canela, leite condensado e um toque de côco ralado.',
    ingredients: ['Banana', 'Canela', 'Leite condensado', 'Côco ralado'],
    price: 6000,
    category: 'doces',
    image: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?q=80&w=800&auto=format&fit=crop',
    vegetarian: true,
  },
];
