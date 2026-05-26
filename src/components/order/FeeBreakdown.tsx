import { Ticket, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export function FeeBreakdown() {
  const items = useCartStore((state) => state.items);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = 3.5;
  const packingFee = 1.5;
  const discount = 5;
  const total = subtotal + deliveryFee + packingFee - discount;

  const fees = [
    { label: '商品小计', value: subtotal, isPositive: true },
    { label: '配送费', value: deliveryFee, isPositive: true },
    { label: '打包费', value: packingFee, isPositive: true },
    { label: '红包/优惠券', value: discount, isPositive: false },
  ];

  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-3 shadow-sm">
      <div className="flex items-center gap-4 mb-4">
        <button className="flex items-center gap-1 text-primary text-sm">
          <Ticket size={16} />
          <span>商家优惠券</span>
          <span className="text-secondary">已减¥5</span>
        </button>
        <button className="flex items-center gap-1 text-secondary text-sm">
          <Tag size={16} />
          <span>店铺满减活动</span>
          <span>-¥2.5</span>
        </button>
      </div>
      
      <div className="border-t border-gray-100 pt-4 space-y-3">
        {fees.map((fee) => (
          <div key={fee.label} className="flex items-center justify-between">
            <span className="text-gray-600 text-sm">{fee.label}</span>
            <span className={fee.isPositive ? 'text-gray-700 text-sm' : 'text-secondary text-sm'}>
              {fee.isPositive ? '¥' : '-¥'}{fee.value}
            </span>
          </div>
        ))}
        
        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-sm">极速配送·延时赔付</span>
          </div>
          <div className="text-right">
            <span className="text-gray-400 text-xs">已优惠 ¥7.5</span>
            <div className="text-secondary font-bold">合计 ¥{total}</div>
          </div>
        </div>
      </div>
    </div>
  );
}