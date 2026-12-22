import { cn } from '../lib/utils';
import { Cart, CartItem } from '../components/Cart';
import { CouponInput } from '../components/CouponInput';

export interface CheckoutProps {
  items: CartItem[];
  onCheckout: () => void;
  onBack: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ items, onCheckout, onBack }) => {
  const [coupon, setCoupon] = React.useState<string>('');
  const [discount, setDiscount] = React.useState<number>(0);
  const [paymentMethod, setPaymentMethod] = React.useState<'pix' | 'card' | 'krypt'>('pix');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 8.50;
  const total = subtotal + deliveryFee - discount;

  return (
    <section className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-dark flex items-center gap-2"
          >
            ← Voltar
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Delivery Address */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-dark mb-4">Endereço de entrega</h2>
              <div className="flex items-start gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <p className="font-medium">Rua Exemplo, 123</p>
                  <p className="text-sm text-gray-500">Centro, São Paulo - SP</p>
                </div>
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-dark mb-4">Cupom de desconto</h2>
              <CouponInput
                value={coupon}
                onChange={(v) => setCoupon(v)}
                onApply={() => {
                  if (coupon === 'PRIMEIRO10') {
                    setDiscount(subtotal * 0.1);
                  }
                }}
                discount={discount}
              />
              {discount > 0 && (
                <p className="mt-2 text-sm text-green-600">
                  Desconto aplicado: -R$ {discount.toFixed(2)}
                </p>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-dark mb-4">Forma de pagamento</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary">
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={paymentMethod === 'pix'}
                    onChange={() => setPaymentMethod('pix')}
                    className="text-primary"
                  />
                  <div>
                    <p className="font-medium">PIX</p>
                    <p className="text-sm text-gray-500">Pagamento instantâneo</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="text-primary"
                  />
                  <div>
                    <p className="font-medium">Cartão</p>
                    <p className="text-sm text-gray-500">Crédito ou débito</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary">
                  <input
                    type="radio"
                    name="payment"
                    value="krypt"
                    checked={paymentMethod === 'krypt'}
                    onChange={() => setPaymentMethod('krypt')}
                    className="text-primary"
                  />
                  <div>
                    <p className="font-medium">Krypt Pay</p>
                    <p className="text-sm text-gray-500">Carteira digital</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Cart */}
          <div>
            <Cart
              items={items}
              onRemove={() => {}}
              onClear={() => {}}
              onCheckout={onCheckout}
            />
          </div>
        </div>
      </div>
    </section>
  );
};