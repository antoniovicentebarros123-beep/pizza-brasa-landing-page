import { useMemo, useState } from 'react';
import { pizzas } from '@/data/pizzas';
import { CATEGORY_LABELS, PizzaCategory } from '@/types';
import PizzaCard from './PizzaCard';

type FilterOption = 'todos' | PizzaCategory;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'tradicionais', label: CATEGORY_LABELS.tradicionais },
  { id: 'especiais', label: CATEGORY_LABELS.especiais },
  { id: 'doces', label: CATEGORY_LABELS.doces },
];

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');

  const filteredPizzas = useMemo(() => {
    if (activeFilter === 'todos') return pizzas;
    return pizzas.filter((pizza) => pizza.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="cardapio" className="bg-carvao-950 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-body text-xs font-bold uppercase tracking-widest text-brasa-400">
            O nosso cardápio
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Escolha a sua favorita
          </h2>
          <p className="mt-3 font-body text-white/60">
            Todas as pizzas são feitas na hora, com massa artesanal fermentada por 48 horas.
          </p>
        </div>

        {/* Filtros */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-5 py-2.5 font-body text-sm font-semibold transition-all ${
                activeFilter === filter.id
                  ? 'bg-brasa-500 text-white shadow-glow'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid de pizzas */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>
      </div>
    </section>
  );
}
