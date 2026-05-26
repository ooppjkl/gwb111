import { Star, Clock, Navigation, ChevronRight, Tag } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '../common/Badge';
import type { Store } from '@/data/types';

interface StoreHeaderProps {
  store: Store;
}

export function StoreHeader({ store }: StoreHeaderProps) {
  return (
    <div className="relative">
      <div className="h-48 relative">
        <Image
          src={store.image}
          alt={store.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      
      <div className="relative bg-white rounded-t-3xl -mt-12 px-4 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800 mt-2">{store.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1">
                <Star className="text-yellow-400 fill-yellow-400" size={16} />
                <span className="font-bold text-yellow-500">{store.rating}</span>
              </div>
              <span className="text-gray-500 text-sm">月售 {store.monthlySales}+</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-600 text-xs rounded-full">
                营业中
              </span>
            </div>
          </div>
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
            <Tag size={24} className="text-gray-400" />
          </div>
        </div>
        
        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            预计 {store.deliveryTime} 分钟
          </span>
          <span className="flex items-center gap-1">
            <Navigation size={14} />
            距您 {store.distance}km
          </span>
        </div>
        
        <div className="flex items-center justify-between mt-3 px-1">
          <div className="flex items-center gap-2">
            <span className="text-primary font-medium">起送¥{store.deliveryFee}</span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500">配送¥{store.deliveryFee}</span>
          </div>
          <div className="flex items-center gap-1 text-primary text-sm">
            <span>优惠</span>
            <ChevronRight size={16} />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3">
          {store.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </div>
    </div>
  );
}