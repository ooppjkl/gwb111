import { Palette, Sparkles, Package, BarChart3 } from 'lucide-react';

const services = [
  { icon: Palette, title: '店铺装修', desc: '专业视觉团队设计', color: 'bg-cyan-50' },
  { icon: Sparkles, title: '活动策划', desc: '定制化营销方案', color: 'bg-orange-50' },
  { icon: Package, title: '物资供应', desc: '定制包装与工服', color: 'bg-blue-50' },
  { icon: BarChart3, title: '大数据选品', desc: '分析区域消费热点', color: 'bg-purple-50' },
];

export function Services() {
  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-4 shadow-sm">
      <h3 className="font-bold text-gray-800 mb-4">经营支持服务</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className={`${service.color} rounded-xl p-4 transition-transform duration-200 hover:scale-[1.02]`}
            >
              <Icon size={24} className="text-primary mb-2" />
              <h4 className="font-bold text-gray-800 text-sm">{service.title}</h4>
              <p className="text-gray-500 text-xs mt-1">{service.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}