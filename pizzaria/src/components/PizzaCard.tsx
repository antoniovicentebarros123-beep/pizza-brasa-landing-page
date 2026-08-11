import { Flame, Leaf, Plus } from 'lucide-react';
import { Pizza } from '@/types';
import { formatKz } from '@/utils/formatters';
import { useCart } from '@/hooks/useCart';

interface PizzaCardProps {
  pizza: Pizza;
}

export default function PizzaCard({ pizza }: PizzaCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-carvao-800/60 ring-1 ring-white/5 transition-all duration-300 hover:-translate-y-1 hover:ring-brasa-500/40 hover:shadow-xl hover:shadow-black/30">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={pizza.image}
          alt={pizza.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-carvao-950/80 to-transparent" />

        <div className="absolute left-3 top-3 flex gap-2">
          {pizza.popular && (
            <span className="rounded-full bg-ouro-400 px-2.5 py-1 font-body text-[11px] font-bold text-carvao-950">
              ⭐ Popular
            </span>
          )}
          {pizza.spicy && (
            <span className="flex items-center gap-1 rounded-full bg-brasa-600 px-2.5 py-1 font-body text-[11px] font-bold text-white">
              <Flame className="h-3 w-3" /> Picante
            </span>
          )}
          {pizza.vegetarian && (
            <span className="flex items-center gap-1 rounded-full bg-green-600 px-2.5 py-1 font-body text-[11px] font-bold text-white">
              <Leaf className="h-3 w-3" /> Veg
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-lg font-bold text-white">{pizza.name}</h3>
        <p className="mt-1.5 flex-1 font-body text-sm leading-relaxed text-white/60">
          {pizza.description}
        </p>

        <p className="mt-2 font-body text-xs text-white/40">
          {pizza.ingredients.join(' · ')}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-extrabold text-ouro-400">
            {formatKz(pizza.price)}
          </span>
          <button
            onClick={() => addToCart(pizza)}
            className="flex items-center gap-1.5 rounded-full bg-brasa-500 px-4 py-2.5 font-body text-sm font-bold text-white transition-colors hover:bg-brasa-600 active:scale-95"
            aria-label={`Adicionar ${pizza.name} ao pedido`}
          >
            <Plus className="h-4 w-4" />
            Pedir
          </button>
        </div>
      </div>
    </article>
  );
}
