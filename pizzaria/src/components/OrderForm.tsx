import { FormEvent, useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { CustomerInfo, PaymentMethod } from '@/types';
import { formatKz, isValidAngolaPhone } from '@/utils/formatters';
import { buildWhatsappOrderLink } from '@/utils/whatsapp';
import { storeInfo } from '@/data/store';

interface OrderFormProps {
  onBack: () => void;
  onSuccess: () => void;
}

const PAYMENT_OPTIONS: PaymentMethod[] = ['TPA', 'Transferência Bancária', 'Numerário (Cash)'];

type FormErrors = Partial<Record<keyof CustomerInfo, string>>;

const INITIAL_FORM: CustomerInfo = {
  name: '',
  phone: '',
  street: '',
  neighborhood: '',
  reference: '',
  paymentMethod: 'TPA',
  notes: '',
};

export default function OrderForm({ onBack, onSuccess }: OrderFormProps) {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState<CustomerInfo>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof CustomerInfo, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 3) {
      nextErrors.name = 'Indique o nome completo';
    }
    if (!isValidAngolaPhone(form.phone)) {
      nextErrors.phone = 'Número inválido. Ex: 923 000 000';
    }
    if (!form.street.trim()) {
      nextErrors.street = 'Indique a rua';
    }
    if (!form.neighborhood.trim()) {
      nextErrors.neighborhood = 'Indique o bairro';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const link = buildWhatsappOrderLink({
      storeWhatsapp: storeInfo.whatsappNumber,
      customer: form,
      items,
      total,
    });

    window.open(link, '_blank', 'noopener,noreferrer');
    clearCart();
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 font-body text-sm text-white/60 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar ao carrinho
      </button>

      {/* Resumo do pedido */}
      <div className="rounded-xl bg-white/5 p-3">
        <p className="mb-2 font-body text-xs font-semibold uppercase tracking-wide text-white/40">
          Resumo do pedido
        </p>
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li
              key={item.pizza.id}
              className="flex justify-between font-body text-sm text-white/80"
            >
              <span>
                {item.quantity}x {item.pizza.name}
              </span>
              <span>{formatKz(item.pizza.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex justify-between border-t border-white/10 pt-2 font-display text-sm font-bold text-ouro-400">
          <span>Total</span>
          <span>{formatKz(total)}</span>
        </div>
      </div>

      {/* Dados do cliente */}
      <FormField
        label="Nome completo"
        value={form.name}
        onChange={(v) => handleChange('name', v)}
        placeholder="Ex: João Manuel"
        error={errors.name}
      />
      <FormField
        label="Telefone / WhatsApp"
        value={form.phone}
        onChange={(v) => handleChange('phone', v)}
        placeholder="923 000 000"
        type="tel"
        error={errors.phone}
      />

      <div className="grid grid-cols-2 gap-3">
        <FormField
          label="Rua"
          value={form.street}
          onChange={(v) => handleChange('street', v)}
          placeholder="Rua da Missão"
          error={errors.street}
        />
        <FormField
          label="Bairro"
          value={form.neighborhood}
          onChange={(v) => handleChange('neighborhood', v)}
          placeholder="Talatona"
          error={errors.neighborhood}
        />
      </div>

      <FormField
        label="Ponto de referência"
        value={form.reference}
        onChange={(v) => handleChange('reference', v)}
        placeholder="Perto do mercado, portão azul..."
      />

      {/* Forma de pagamento */}
      <div>
        <label className="mb-1.5 block font-body text-sm font-medium text-white/70">
          Forma de pagamento
        </label>
        <div className="grid grid-cols-3 gap-2">
          {PAYMENT_OPTIONS.map((option) => (
            <button
              type="button"
              key={option}
              onClick={() => handleChange('paymentMethod', option)}
              className={`rounded-lg border px-2 py-2.5 text-center font-body text-xs font-semibold transition-colors ${
                form.paymentMethod === option
                  ? 'border-brasa-500 bg-brasa-500/20 text-brasa-300'
                  : 'border-white/10 text-white/60 hover:border-white/20'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <FormField
        label="Observações (opcional)"
        value={form.notes ?? ''}
        onChange={(v) => handleChange('notes', v)}
        placeholder="Sem cebola, tocar campainha, etc."
        as="textarea"
      />

      <button
        type="submit"
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-green-600 py-3.5 font-display text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.01] active:scale-95"
      >
        <MessageCircle className="h-5 w-5" />
        Enviar Pedido pelo WhatsApp
      </button>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  as?: 'input' | 'textarea';
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  as = 'input',
}: FormFieldProps) {
  const sharedClasses = `w-full rounded-lg border bg-white/5 px-3 py-2.5 font-body text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-500/60 focus:ring-red-500/40'
      : 'border-white/10 focus:border-brasa-500/60 focus:ring-brasa-500/30'
  }`;

  return (
    <div>
      <label className="mb-1.5 block font-body text-sm font-medium text-white/70">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className={sharedClasses}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={sharedClasses}
        />
      )}
      {error && <p className="mt-1 font-body text-xs text-red-400">{error}</p>}
    </div>
  );
}
