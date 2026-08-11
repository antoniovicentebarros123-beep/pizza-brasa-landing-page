import { Flame, Star, Clock } from 'lucide-react';

export default function Hero() {
  const scrollToMenu = () => {
    document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-carvao-950 pb-16 pt-28 md:pb-24 md:pt-36"
    >
      {/* Background decor */}
      <div className="absolute inset-0 bg-grain [background-size:22px_22px] opacity-40" />
      <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-brasa-600/30 blur-3xl" />
      <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-ouro-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {/* Texto */}
        <div className="order-2 md:order-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-ouro-400 ring-1 ring-white/10">
            <Flame className="h-3.5 w-3.5" />
            Assadas ao forno de lenha
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            A pizza artesanal que{' '}
            <span className="bg-gradient-to-r from-brasa-400 to-ouro-400 bg-clip-text text-transparent">
              Luanda
            </span>{' '}
            já não vive sem
          </h1>

          <p className="mt-5 max-w-lg font-body text-base text-white/70 sm:text-lg">
            Massa fermentada 48h, ingredientes frescos e aquele toque de brasa.
            Peça agora pelo WhatsApp e receba quentinha em casa, em menos de 40 minutos.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={scrollToMenu}
              className="rounded-full bg-gradient-to-r from-brasa-500 to-brasa-600 px-8 py-3.5 text-center font-display text-base font-bold text-white shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
            >
              Ver Cardápio 🍕
            </button>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full border border-white/15 px-8 py-3.5 text-center font-body text-sm font-semibold text-white/90 transition-colors hover:bg-white/5"
            >
              Localização & Horários
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex text-ouro-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-body text-sm text-white/70">4.9 (320 avaliações)</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Clock className="h-4 w-4 text-brasa-400" />
              <span className="font-body text-sm">Entrega em ~35 min</span>
            </div>
          </div>
        </div>

        {/* Imagem */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-0 -z-10 rounded-full bg-brasa-500/30 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop"
              alt="Pizza artesanal Pizza Brasa recém-saída do forno"
              className="animate-float w-full rounded-[2rem] object-cover shadow-2xl shadow-black/50 ring-1 ring-white/10"
            />
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-8">
              <p className="font-display text-lg font-extrabold text-carvao-900">+15.000</p>
              <p className="font-body text-xs text-carvao-800/70">pizzas entregues</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
