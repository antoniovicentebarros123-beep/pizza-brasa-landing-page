import { ChefHat, Flame, Truck, Wheat } from 'lucide-react';

const FEATURES = [
  {
    icon: Wheat,
    title: 'Massa Fermentada 48h',
    description: 'Levedação lenta para uma massa leve, crocante e cheia de sabor.',
  },
  {
    icon: Flame,
    title: 'Forno a Lenha',
    description: 'Cozedura tradicional ao carvão que dá aquele toque defumado único.',
  },
  {
    icon: ChefHat,
    title: 'Ingredientes Frescos',
    description: 'Selecionamos fornecedores locais para garantir máxima qualidade.',
  },
  {
    icon: Truck,
    title: 'Entrega Rápida',
    description: 'Da cozinha à sua mesa em cerca de 35 minutos, em toda Luanda.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="bg-carvao-900 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=900&auto=format&fit=crop"
              alt="Chef preparando pizza artesanal no forno a lenha"
              className="w-full rounded-3xl object-cover shadow-2xl shadow-black/40"
            />
          </div>

          <div>
            <span className="font-body text-xs font-bold uppercase tracking-widest text-brasa-400">
              A nossa história
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Tradição italiana, tempero angolano
            </h2>
            <p className="mt-4 font-body text-white/60">
              Há mais de 8 anos a servir Luanda com pizzas feitas à mão, num forno a lenha
              genuíno. Cada pizza é preparada na hora do pedido — nada de massa congelada,
              nada de atalhos. Só sabor de verdade.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brasa-500/15 text-brasa-400">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-0.5 font-body text-xs text-white/50">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
