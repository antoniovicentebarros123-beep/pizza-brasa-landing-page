import { CartItem, CustomerInfo } from '@/types';
import { formatKz, normalizeAngolaPhone } from './formatters';

interface BuildWhatsappLinkParams {
  storeWhatsapp: string; // número da pizzaria, formato 244XXXXXXXXX
  customer: CustomerInfo;
  items: CartItem[];
  total: number;
}

/**
 * Monta a mensagem formatada do pedido e devolve o link wa.me pronto a abrir.
 */
export function buildWhatsappOrderLink({
  storeWhatsapp,
  customer,
  items,
  total,
}: BuildWhatsappLinkParams): string {
  const itemsList = items
    .map((item) => {
      const subtotal = item.pizza.price * item.quantity;
      return `• ${item.quantity}x ${item.pizza.name} — ${formatKz(subtotal)}`;
    })
    .join('\n');

  const enderecoCompleto = [customer.street, customer.neighborhood, customer.reference]
    .filter(Boolean)
    .join(', ');

  const message = [
    `🍕 *NOVO PEDIDO — ${storeNameFallback()}*`,
    '',
    `*Cliente:* ${customer.name}`,
    `*Telefone:* ${normalizeAngolaPhone(customer.phone)}`,
    '',
    '*Itens do pedido:*',
    itemsList,
    '',
    `*Total:* ${formatKz(total)}`,
    '',
    `*Endereço de entrega:*`,
    enderecoCompleto,
    '',
    `*Forma de pagamento:* ${customer.paymentMethod}`,
    customer.notes ? `\n*Observações:* ${customer.notes}` : '',
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  const encodedMessage = encodeURIComponent(message);
  const normalizedStoreNumber = normalizeAngolaPhone(storeWhatsapp);

  return `https://wa.me/${normalizedStoreNumber}?text=${encodedMessage}`;
}

// Mantém o gerador independente de contexto de UI — nome da loja isolado aqui.
function storeNameFallback(): string {
  return 'Pizza Brasa';
}
