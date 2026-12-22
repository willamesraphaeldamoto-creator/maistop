import { cn } from '../lib/utils';
import { Store } from '../types/store';

export interface StoreCardProps {
  store: Store;
  onSelect: (store: Store) => void;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store, onSelect }) => {
  return (
    <div
      className={cn(
        'rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-primary cursor-pointer',
        'bg-white'
      )}
      onClick={() => onSelect(store)}
    >
      <div className="relative h-48 bg-gray-100">
        {store.logo_url ? (
          <img
            src={store.logo_url}
            alt={store.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <span className="text-4xl font-bold text-gray-300">{store.name[0]}</span>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            store.is_open ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          )}>
            {store.is_open ? 'Aberto' : 'Fechado'}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg text-dark mb-1">{store.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{store.description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>📍 {store.address.city}</span>
          <span>💰 Taxa: R$ {store.delivery_fee.toFixed(2)}</span>
        </div>
        
        <div className="mt-3">
          <span className="text-xs text-gray-500">
            ⏱️ Entrega estimada: {store.estimated_delivery_time} min
          </span>
        </div>
      </div>
    </div>
  );
};