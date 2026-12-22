import { cn } from '../lib/utils';
import { Store } from '../types/store';
import { ProductCard } from '../components/ProductCard';

export interface StoreDetailProps {
  store: Store;
}

export const StoreDetail: React.FC<StoreDetailProps> = ({ store }) => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-2">{store.name}</h1>
        <p className="text-gray-600 mb-4">{store.description}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>📍 {store.address.city}</span>
          <span>⏱️ {store.estimated_delivery_time} min</span>
          <span>💰 Taxa: R$ {store.delivery_fee.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mock products */}
        {[
          { id: '1', name: 'Hambúrguer', price: 25.00, unit: 'un' },
          { id: '2', name: 'Batata Frita', price: 12.00, unit: 'porção' },
          { id: '3', name: 'Refrigerante', price: 6.00, unit: 'lata' },
        ].map((product) => (
          <ProductCard
            key={product.id}
            product={product as any}
            onAddToCart={() => alert('Adicionado ao carrinho')}
          />
        ))}
      </div>
    </div>
  );
};