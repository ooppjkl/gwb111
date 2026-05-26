import { Clock, Calendar, Package } from 'lucide-react';
import { cn } from '@/utils/cn';

interface DeliveryOptionsProps {
  selectedOption: string;
  onSelect: (option: string) => void;
}

const options = [
  { id: 'timely', name: '准时送达', desc: '超时赔付', icon: Clock },
  { id: 'scheduled', name: '预约送餐', desc: '指定时段', icon: Calendar },
  { id: 'contactless', name: '无接触', desc: '放置门外', icon: Package },
];

export function DeliveryOptions({ selectedOption, onSelect }: DeliveryOptionsProps) {
  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-3 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="text-primary" size={18} />
          <span className="font-bold text-gray-800">送达时间</span>
        </div>
        <span className="text-primary font-medium">预计 12:45 送达</span>
      </div>
      
      <div className="flex gap-3">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedOption === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={cn(
                'flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200',
                isSelected
                  ? 'bg-primary/10 border-2 border-primary'
                  : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
              )}
            >
              <Icon size={20} className={cn(isSelected ? 'text-primary' : 'text-gray-500')} />
              <span className={cn('font-medium text-sm', isSelected ? 'text-primary' : 'text-gray-700')}>
                {option.name}
              </span>
              <span className="text-xs text-gray-400">{option.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}