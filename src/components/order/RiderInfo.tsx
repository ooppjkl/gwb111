import { Star, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { orders } from '@/data/mockData';

export function RiderInfo() {
  const order = orders[0];
  const rider = order.rider;

  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-3 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-primary">{rider.name[0]}</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle size={12} className="text-white" />
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">{rider.name}</span>
            <div className="flex items-center gap-1">
              <Star className="text-yellow-400 fill-yellow-400" size={14} />
              <span className="text-sm text-gray-600">{rider.rating}</span>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-1">
            已配送 {rider.deliveries}+ 单 | 平台认证骑手
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <MessageCircle size={18} className="text-gray-600" />
          </button>
          <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors">
            <Phone size={18} className="text-white" />
          </button>
        </div>
      </div>
      
      <button className="w-full mt-4 py-3 border border-gray-200 rounded-xl text-gray-600 text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
        <span>查看订单详情</span>
      </button>
    </div>
  );
}