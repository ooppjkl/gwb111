import { Store } from 'lucide-react';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import { stores } from '@/data/mockData';

export function OrderItems() {
  const items = useCartStore((state) => state.items);
  const store = stores[0];

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl mx-3 p-8 mt-3 shadow-sm text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Store className="text-gray-400" size={32} />
        </div>
        <p className="text-gray-500">购物车为空，请先选择商品</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-3 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Store className="text-primary" size={18} />
        <span className="font-bold text-gray-800">{store.name}</span>
      </div>
      
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.product.id} className="flex gap-3">
            <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
              <Image
                src={item.product.image}
                alt={item.product.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800 truncate">{item.product.name}</h4>
              <p className="text-gray-500 text-xs mt-0.5">{item.product.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-secondary font-bold">¥{item.product.price}</span>
                <span className="text-gray-400 text-sm">x{item.quantity}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}