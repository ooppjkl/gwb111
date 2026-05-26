import { Phone, MessageCircle, Clock } from 'lucide-react';
import Image from 'next/image';
import { orders } from '@/data/mockData';

export function OrderStatusHeader() {
  const order = orders[0];
  const statusSteps = [
    { label: '商家已出餐', completed: true },
    { label: '骑手配送中', completed: true },
    { label: '预计送达', completed: false },
  ];

  return (
    <div className="relative">
      <div className="h-56 relative overflow-hidden">
        <Image
          src="https://picsum.photos/seed/rider/1024/512"
          alt="骑手"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
            <MessageCircle size={18} className="text-gray-700" />
          </button>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Phone size={18} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="relative bg-white rounded-t-3xl -mt-16 px-4 pb-4">
        <div className="flex items-center justify-center mb-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Phone size={20} className="text-white" />
            </div>
          </div>
        </div>
        
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="text-primary" size={20} />
            <span className="text-3xl font-bold text-gray-800">{order.estimatedTime}</span>
            <span className="text-gray-500">预计送达</span>
          </div>
          <p className="text-gray-500 text-sm">预计还有 12 分钟</p>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="px-3 py-1 bg-primary text-white text-sm font-medium rounded-full">
            配送中
          </span>
        </div>
        
        <div className="relative flex items-center justify-between px-6">
          {statusSteps.map((step, index) => (
            <div key={step.label} className="flex flex-col items-center">
              <div
                className={`w-4 h-4 rounded-full ${step.completed ? 'bg-primary' : 'bg-gray-300'}`}
              />
              <span className={`text-xs mt-2 ${step.completed ? 'text-gray-800' : 'text-gray-400'}`}>
                {step.label}
              </span>
              {index < statusSteps.length - 1 && (
                <div
                  className={`absolute top-2 w-1/3 h-0.5 ${step.completed ? 'bg-primary' : 'bg-gray-200'}`}
                  style={{ left: `${(index + 1) * 33.33}%`, transform: 'translateX(-50%)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}