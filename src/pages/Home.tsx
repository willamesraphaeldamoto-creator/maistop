import { cn } from '../lib/utils';
import { StoreList } from '../pages/StoreList';
import { CouponInput } from '../components/CouponInput';

export const Home: React.FC = () => {
  const [stores, setStores] = React.useState<Store[]>([]);
  const [coupon, setCoupon] = React.useState<string>('');
  
  const searchStores = async (query: string) => {
    // Mock stores search
    const mockStores: Store[] = [
      {
        id: '1',
        name: 'Burguer Place',
        description: 'Hambúrgueres artesanais e batatas',
        logo_url: '/placeholder.svg?height=200&width=300',
        address: {
          id: '1',
          user_id: '1',
          street: 'Av. Principal',
          number: '123',
          neighborhood: 'Centro',
          city: 'São Paulo',
          state: 'SP',
          cep: '01001-000',
          latitude: -23.5505,
          longitude: -46.6333,
          is_default: true,
          created_at: new Date().toISOString(),
        },
        is_open: true,
        opening_hours: {
          monday: { open: '08:00', close: '22:00' },
          tuesday: { open: '08:00', close: '22:00' },
          wednesday: { open: '08:00', close: '22:00' },
          thursday: { open: '08:00', close: '22:00' },
          friday: { open: '08:00', close: '22:00' },
          saturday: { open: '09:00', close: '23:00' },
          sunday: { open: '10:00', close: '20:00' },
        },
        delivery_fee: 8.50,
        min_order: 25.00,
        estimated_delivery_time: 30,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
    setStores(mockStores);
  };

  return (
    <section className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-dark mb-2">MAISTOP</h1>
          <p className="text-lg text-gray-500">Entregas e corridas em um só lugar</p>
        </header>
        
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
              onSelect={() => alert('Ver detalhes do restaurante')}
            />
          ))}
        </div>
        
        {/* CTA */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-sm text-gray-500">
            Baixe nosso app e receba seu primeiro pedido grátis!
          </p>
        </div>
      </div>
    </section>
  );
};