import { cn } from '../lib/utils';

export interface CouponInputProps {
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  discount?: number;
}

export const CouponInput: React.FC<CouponInputProps> = ({
  value,
  onChange,
  onApply,
  discount
}) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Código do cupom"
        className={cn(
          'flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'text-sm'
        )}
      />
      <button
        onClick={onApply}
        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm"
      >
        Aplicar
      </button>
    </div>
  );
};