import { UtensilsCrossed, ShoppingBag, Coffee, Heart, Flower2, CupSoda, Leaf, Zap } from 'lucide-react';
import { categories } from '@/data/mockData';

const iconMap: Record<string, typeof UtensilsCrossed> = {
  UtensilsCrossed,
  ShoppingBag,
  Coffee,
  Heart,
  Flower2,
  CupSoda,
  Leaf,
  Zap,
};

export function CategoryGrid() {
  return (
    <div className="bg-white rounded-2xl p-4 mx-3 mt-3 shadow-sm animate-fadeIn">
      <div className="grid grid-cols-4 gap-4">
        {categories.map((category, index) => {
          const Icon = iconMap[category.icon];
          return (
            <button
              key={category.id}
              className="flex flex-col items-center gap-2 transition-transform duration-200 hover:scale-105 active:scale-95"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <Icon size={24} style={{ color: category.color }} />
              </div>
              <span className="text-xs text-gray-700 font-medium">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}