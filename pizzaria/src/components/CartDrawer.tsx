import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatKz } from '@/utils/formatters';
import OrderForm from './OrderForm';

export default function CartDrawer() {
  const { items, total, isCartOpen, closeCart, addToCart, decreaseQuantity, removeFromCart } =
    useCart();
  const [showOrderForm, setShowOrderForm] = useState(false);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => {
          closeCart();
          setShowOrderForm(false);
        }}
      />

      {/* Drawer */}
      <div className="relative flex h-full w-full max-w-md flex-col bg-carvao-900 shadow-2xl animate-fade-up sm:max-w-lg">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <ShoppingBag className="h-5 w-5 text-brasa-400" />
            {showOrderForm ? 'Finalizar Pedido' : 'O seu pedido'}
          </h2>
          <button
            onClick={() => {
              closeCart();
              setShowOrderForm(false);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/5 hover:text-white"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-white/20" />
              <p className="mt-3 font-body text-white/50">O seu carrinho está vazio</p>
              <p className="font-body text-sm text-white/30">
                Adicione pizzas do cardápio para continuar
              </p>
            </div>
          ) : showOrderForm ? (
            <OrderForm
              onBack={() => setShowOrderForm(false)}
              onSuccess={() => {
                setShowOrderForm(false);
                closeCart();
              }}
            />
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.pizza.id}
                  className="flex gap-3 rounded-xl bg-white/5 p-3"
                >
                  <img
                    src={item.pizza.image}
                    alt={item.pizza.name}
                    className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-body text-sm font-semibold text-white">
                        {item.pizza.name}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.pizza.id)}
                        className="text-white/40 hover:text-brasa-400"
                        aria-label={`Remover ${item.pizza.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-body text-xs text-white/50">
                      {formatKz(item.pizza.price)} / unid.
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full bg-white/10 px-1.5 py-1">
                        <button
                          onClick={() => decreaseQuantity(item.pizza.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-white/10"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center font-body text-sm text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => addToCart(item.pizza)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-white hover:bg-white/10"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-sm font-bold text-ouro-400">
                        {formatKz(item.pizza.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !showOrderForm && (
          <div className="border-t border-white/10 px-5 py-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-body text-white/70">Total</span>
              <span className="font-display text-xl font-extrabold text-white">
                {formatKz(total)}
              </span>
            </div>
            <button
              onClick={() => setShowOrderForm(true)}
              className="w-full rounded-full bg-gradient-to-r from-brasa-500 to-brasa-600 py-3.5 text-center font-display text-base font-bold text-white shadow-glow transition-transform hover:scale-[1.01] active:scale-95"
            >
              Continuar para Entrega
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
