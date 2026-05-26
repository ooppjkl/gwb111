import { Button } from '../common/Button';
import { useCartStore } from '@/store/cartStore';

export function OrderBottom() {
  const items = useCartStore((state) => state.items);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = 3.5;
  const packingFee = 1.5;
  const discount = 5;
  const total = subtotal + deliveryFee + packingFee - discount;

  const handleSubmit = () => {
    window.location.href = '/order/status/ORD001';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 z-50">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-gray-600 text-sm">应付</span>
            <span className="text-secondary font-bold text-2xl">¥{total}</span>
          </div>
          <span className="text-gray-400 text-xs">为您节省了 ¥7.5</span>
        </div>
        
        <Button onClick={handleSubmit} className="px-8">
          提交订单
        </Button>
      </div>
    </div>
  );
}