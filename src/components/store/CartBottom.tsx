import { ShoppingCart, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Button } from '../common/Button';

export function CartBottom() {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const deliveryFee = 4;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 z-50">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <ShoppingCart className="text-white" size={22} />
            </div>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-white text-xs rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </div>
          
          {totalItems > 0 && (
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-secondary font-bold text-xl">¥{totalPrice}</span>
                <span className="text-gray-400 text-xs">另需配送费 ¥{deliveryFee}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <MessageCircle size={20} className="text-gray-600" />
          </button>
          
          <Link href="/order/confirm">
            <Button size="sm" className="px-6">
              去结算
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}