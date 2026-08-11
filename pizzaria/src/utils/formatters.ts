/**
 * Formata um valor numérico como Kwanzas Angolanos.
 * Exemplo: 7500 -> "7.500 Kz"
 */
export function formatKz(value: number): string {
  const formatted = new Intl.NumberFormat('pt-AO', {
    maximumFractionDigits: 0,
  }).format(value);
  return `${formatted} Kz`;
}

/**
 * Valida um número de telefone/WhatsApp angolano (9 dígitos, começa por 9).
 * Aceita formatos com ou sem espaços/traços.
 */
export function isValidAngolaPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  const local = digits.startsWith('244') ? digits.slice(3) : digits;
  return /^9\d{8}$/.test(local);
}

/**
 * Normaliza um telefone angolano para o formato internacional
 * usado pela API do WhatsApp: 244XXXXXXXXX
 */
export function normalizeAngolaPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const local = digits.startsWith('244') ? digits.slice(3) : digits;
  return `244${local}`;
}
