import { Phone, Headphones, CheckCircle } from 'lucide-react';

export function ContactInfo() {
  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-primary">林</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle size={12} className="text-white" />
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">林经理</span>
          </div>
          <p className="text-gray-500 text-xs mt-1">专属招商顾问 · 在线中</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors">
            <Headphones size={18} className="text-primary" />
          </button>
          <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors">
            <Phone size={18} className="text-white" />
          </button>
        </div>
      </div>
      
      <button className="w-full mt-4 py-3 bg-gray-50 rounded-xl text-gray-600 text-sm hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
        <CheckCircle size={16} className="text-primary" />
        <span>官方认证入驻通道</span>
      </button>
    </div>
  );
}