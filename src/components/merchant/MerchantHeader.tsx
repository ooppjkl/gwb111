import { Zap, Users, Clock } from 'lucide-react';

export function MerchantHeader() {
  const stats = [
    { icon: Users, value: '10W+', label: '日活跃用户' },
    { icon: Users, value: '2.5k', label: '合作商家' },
    { icon: Clock, value: '30min', label: '平均送达' },
  ];

  return (
    <div className="bg-gradient-to-br from-primary to-cyan-400 px-4 pt-12 pb-24">
      <h1 className="text-white text-2xl font-bold mb-2">快点生活 · 赋能商家</h1>
      <p className="text-white/80 text-sm mb-6">加入我们，触达百万社区高质量消费者</p>
      
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full">
          <Zap size={16} className="text-white" />
          <span className="text-white text-sm font-medium">极速配送</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full">
          <span className="text-white text-sm font-medium">#0元入驻</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
            <div className="text-white text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-white/70 text-xs">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}