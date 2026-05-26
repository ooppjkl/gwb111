import { Star, Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/data/types';
import { cn } from '@/utils/cn';

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  const cartItems = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const getQuantity = (productId: string) => {
    const item = cartItems.find((item) => item.product.id === productId);
    return item?.quantity || 0;
  };

  return (
    <div className="px-4 py-4 space-y-4">
      {products.map((product) => {
        const quantity = getQuantity(product.id);
        return (
          <div
            key={product.id}
            className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm animate-fadeIn"
          >
            <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 truncate">{product.name}</h3>
              <p className="text-gray-500 text-xs mt-1 line-clamp-2">{product.description}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="text-yellow-400 fill-yellow-400" size={12} />
                  <span className="text-xs text-gray-500">{product.rating}</span>
                </div>
                <span className="text-xs text-gray-400">月售 {product.sales}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-secondary font-bold text-lg">¥{product.price}</span>
                  <span className="text-gray-400 text-xs line-through">¥{product.originalPrice}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  {quantity > 0 && (
                    <>
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Minus size={14} className="text-gray-600" />
                      </button>
                      <span className="w-6 text-center font-medium text-gray-800">{quantity}</span>
                    </>
                  )}
                  <button
                    onClick={() => addItem(product)}
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200',
                      quantity > 0
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-secondary text-white hover:bg-secondary/90'
                    )}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}