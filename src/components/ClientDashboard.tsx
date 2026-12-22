import { cn } from '../lib/utils';
import { StoreList } from '../pages/StoreList';
import { Cart } from '../components/Cart';
import { useState } from 'react';

export interface ClientDashboardProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'cliente';
  };
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({ user }) => {
  const [stores, setStores] = useState([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);
      if (existingItem) {
        return prev.map((i) => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter(item => item.id !== id));
  };

  const checkout = () => {
    alert('Iniciando checkout...');
    // In a real app, this would navigate to payment page
    alert('Checkout concluído! Pagamento em andamento...');
  };

  return (
    <section className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-dark mb-2">Bem-vindo, {user.name}!</h1>
          <p className="text-lg text-gray-500">
            Aqui você encontra os melhores restaurantes, faz pedidos e acompanha suas entregas.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-6 rounded-lg border border-gray-200 p-4 bg-white shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium text-gray-500 mb-1">O que busca?</label>
              <input
                type="text"
                placeholder="Restaurante, comida, cidade..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500 mb-1">Entrega para?</label>
              <input
                type="text"
                placeholder="Digite seu CEP ou endereço"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <CouponInput
              value={coupon}
              onChange={(v) => setCoupon(v)}
              onApply={() => alert('Cupom aplicado')}
            />
          </div>
        </div>

        {/* Stores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onSelect={() => alert('Selecione um restaurante para pedir')}
            />
          ))}
        </div>

        {/* Cart */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onClear={() => setCart([])}
            onCheckout={checkout}
          />
        </div>
      </div>
    </section>
  );
};