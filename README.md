# MAISTOP

Plataforma completa de delivery e corridas com backend Supabase.

## Stack

- **Frontend**: React + Vite + TypeScript + Tailwind
- **Backend**: Supabase (Auth, Postgres, Storage, Realtime, Edge Functions)
- **Mapas**: Leaflet + OpenStreetMap
- **Pagamento**: Krypt Pay (API própria) com PIX

## Estrutura do Projeto

```
maistop/
├── supabase/
│   ├── functions/
│   │   ├── create-payment.ts
│   │   ├── krypt-webhook.ts
│   │   ├── calculate-fare.ts
│   │   ├── apply-coupon.ts
│   │   ├── dispatch-ride.ts
│   │   ├── dispatch-delivery.ts
│   │   └── create-payout.ts
│   └── migrations/
│       ├── 001_create_users_table.sql
│       ├── 002_create_addresses_table.sql
│       ├── 003_create_payment_methods_table.sql
│       ├── 004_create_coupons_table.sql
│       ├── 005_create_stores_table.sql
│       ├── 006_create_products_table.sql
│       ├── 007_create_orders_table.sql
│       ├── 008_create_order_items_table.sql
│       ├── 009_create_rides_table.sql
│       ├── 010_create_riders_table.sql
│       ├── 011_create_payouts_table.sql
│       ├── 012_create_notifications_table.sql
│       ├── 013_create_rides_riders_table.sql
│       └── 014_create_orders_riders_table.sql
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   └── types/
├── public/
├── .env.example
├── package.json
└── README.md
```

## Instalação

1. Clone o repositório:
   ```bash
   git clone <repo-url>
   cd maistop
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o Supabase:
   - Crie um projeto no [Supabase](https://supabase.com)
   - Execute as migrations SQL em `supabase/migrations/`
   - Configure as Edge Functions em `supabase/functions/`

4. Configure o Krypt Pay:
   - Crie uma conta no [Krypt Pay](https://kryptpay.com)
   - Obtenha suas credenciais de API
   - Configure as variáveis de ambiente

5. Configure o .env:
   ```bash
   cp .env.example .env
   ```

6. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Perfis de Usuário

- **Cliente**: Faz pedidos de comida e solicita corridas
- **Lojista**: Gerencia produtos e pedidos
- **Entregador**: Recebe e entrega pedidos
- **Motorista**: Realiza corridas de passageiros
- **Admin**: Gerencia toda a plataforma

## Funcionalidades

- Pedidos de comida com cupons de desconto
- Corridas estilo Uber/99
- Pagamento via PIX com Krypt Pay
- Rastreamento em tempo real
- Notificações push
- Painéis de administração