import { Gift } from 'lucide-react';

export function ActivityBanner() {
  return (
    <div className="px-3 mt-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <Gift className="text-white" size={16} />
          </div>
          <span className="font-bold text-gray-800">新人专享¥50大礼包</span>
        </div>
        <button className="px-4 py-1.5 bg-gradient-to-r from-orange-400 to-red-500 text-white text-sm font-medium rounded-full">
          一键领取
        </button>
      </div>
      
      <div className="relative bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-medium">无门槛优惠券</span>
          <span className="text-sm">立即开启生活</span>
        </div>
      </div>
    </div>
  );
}