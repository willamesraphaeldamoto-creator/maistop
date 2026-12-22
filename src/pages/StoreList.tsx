import { cn } from '../lib/utils';
import { Store } from '../types/store';
import { StoreCard } from '../components/StoreCard';

export interface StoreListProps {
  stores: Store[];
}

export const StoreList: React.FC<StoreListProps> = ({ stores }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stores.map((store) => (
        <StoreCard
          key={store.id}
          store={store}
          onSelect={() => alert('Selecione um restaurante')}
        />
      ))}
    </div>
  );
};