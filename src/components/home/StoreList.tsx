import { Star, Clock, Navigation } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { stores } from '@/data/mockData';
import { Badge } from '../common/Badge';

export function StoreList() {
  return (
    <div className="px-3 mt-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <button className="font-bold text-primary border-b-2 border-primary pb-1">综合排序</button>
          <button className="text-gray-500 text-sm">距离</button>
          <button className="text-gray-500 text-sm">评分</button>
          <button className="text-gray-500 text-sm">筛选</button>
        </div>
        <span className="text-gray-400 text-xs">定位: 环球中心</span>
      </div>

      <div className="space-y-3">
        {stores.map((store, index) => (
          <Link
            key={store.id}
            href={`/store/${store.id}`}
            className="block bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow duration-200 animate-fadeIn"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex gap-3">
              <div className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden">
                <Image
                  src={store.image}
                  alt={store.name}
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
                {store.isOpen && (
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-green-500 text-white text-xs rounded">
                    营业中
                  </span>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-800 truncate">{store.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="text-sm font-medium text-gray-700">{store.rating}</span>
                  </div>
                  <span className="text-gray-400 text-xs">月售 {store.monthlySales}+</span>
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Navigation size={12} />
                    {store.distance}km
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {store.deliveryTime}分钟
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-primary text-sm font-medium">起送¥{store.deliveryFee}</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-500 text-sm">配送¥{store.deliveryFee}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {store.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}