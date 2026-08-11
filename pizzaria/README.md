# 🍕 Pizza Brasa — Landing Page

Landing page de alta conversão para pizzarias, desenvolvida como demonstração de portfolio.
Stack: **React 18 + TypeScript + Vite 5 + Tailwind CSS 3**.

## ✨ Funcionalidades

- Design mobile-first, moderno, em tons de vermelho/laranja sobre fundo escuro
- Cardápio interativo com filtro por categoria (Tradicionais, Especiais, Doces)
- Carrinho de compras (quantidade, remoção, total em tempo real)
- Formulário de entrega com validação (nome, telefone, endereço, forma de pagamento)
- Geração automática de link do WhatsApp com a mensagem do pedido já formatada
- Botão flutuante de WhatsApp e secção de contacto/localização com mapa incorporado
- Preços formatados em Kwanzas (AOA), ex: `7.500 Kz`

## 🚀 Como correr o projeto

```bash
# 1. Instalar dependências
npm install

# 2. Ambiente de desenvolvimento
npm run dev

# 3. Build de produção
npm run build

# 4. Pré-visualizar build de produção
npm run preview
```

O projeto abre por defeito em `http://localhost:5173`.

## ⚙️ Configuração rápida (para adaptar a cada cliente)

Edite o ficheiro `src/data/store.ts`:

```ts
export const storeInfo = {
  name: 'Nome da Pizzaria',
  whatsappNumber: '2449XXXXXXXX', // número real, sem "+" nem espaços
  address: '...',
  hours: [...],
  social: { instagram: '...', facebook: '...' },
};
```

Edite o cardápio em `src/data/pizzas.ts` (nome, ingredientes, preço em Kz, imagem, categoria).

## 📁 Estrutura do projeto

```
src/
├── assets/         # Imagens e ícones locais (opcional — hoje usa URLs Unsplash de demo)
├── components/     # Header, Hero, Menu, PizzaCard, CartDrawer, OrderForm, About, Contact, Footer
├── data/           # pizzas.ts (cardápio) e store.ts (dados da pizzaria)
├── hooks/          # useCart.tsx — Context API do carrinho
├── types/          # Interfaces TypeScript (Pizza, Order, CustomerInfo...)
├── utils/          # formatters.ts (Kz), whatsapp.ts (gerador do link)
├── App.tsx
└── main.tsx
```

## 📌 Notas importantes

- As imagens do cardápio usam URLs do Unsplash apenas para efeitos de demonstração.
  Substitua por fotografias reais do cliente antes de entregar em produção.
- O número de WhatsApp em `store.ts` é fictício — troque pelo número real da pizzaria.
- O mapa usa um embed genérico do Google Maps — substitua pela morada exata do cliente.

---
Desenvolvido como amostra de portfolio para venda de serviços de desenvolvimento web
a pizzarias e restaurantes locais em Angola.
