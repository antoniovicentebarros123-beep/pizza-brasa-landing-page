import { Pizza as PizzaIcon } from 'lucide-react';
import { storeInfo } from '@/data/store';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-carvao-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 text-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
          <PizzaIcon className="h-5 w-5 text-brasa-400" />
          {storeInfo.name}
        </div>
        <p className="font-body text-xs text-white/40">
          © {year} {storeInfo.name}. Todos os direitos reservados.
        </p>
        <a
          href="#"
          className="font-body text-xs text-white/30 transition-colors hover:text-brasa-400"
        >
          Desenvolvido por <span className="font-semibold">[Sua Marca / Nome]</span>
        </a>
      </div>
    </footer>
  );
}
