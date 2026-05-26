import { Home, ShoppingCart, Store, User, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/utils/cn';
import { useCartStore } from '@/store/cartStore';

interface BottomNavProps {
  currentPage: 'home' | 'cart' | 'order' | 'register' | 'profile';
}

const navItems = [
  { id: 'home', name: '首页', icon: Home, href: '/' },
  { id: 'cart', name: '购物车', icon: ShoppingCart, href: '/order/confirm' },
  { id: 'order', name: '订单', icon: ClipboardList, href: '/order/status/ORD001' },
  { id: 'register', name: '入驻', icon: Store, href: '/merchant/register' },
  { id: 'profile', name: '我的', icon: User, href: '/' },
];

export function BottomNav({ currentPage }: BottomNavProps) {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 z-50">
      <div className="max-w-lg mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const showBadge = item.id === 'cart' && totalItems > 0;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                'flex flex-col items-center py-1.5 px-3 rounded-xl transition-all duration-200',
                isActive ? 'text-primary bg-primary/5' : 'text-gray-500'
              )}
            >
              <div className="relative">
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                {showBadge && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </div>
              <span className="text-xs mt-0.5">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}