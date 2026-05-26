import { activities } from '@/data/mockData';
import Image from 'next/image';

export function ActivityCarousel() {
  return (
    <div className="px-3 mt-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-800 flex items-center gap-2">
          <span className="w-1 h-4 bg-secondary rounded-full"></span>
          超值特惠
        </h3>
        <button className="text-primary text-sm font-medium">更多活动</button>
      </div>
      
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="relative flex-shrink-0 w-64 rounded-xl overflow-hidden shadow-lg animate-slideUp"
          >
            <Image
              src={activity.image}
              alt={activity.title}
              width={256}
              height={128}
              className="w-full h-32 object-cover"
            />
            {activity.tag && (
              <span className="absolute top-2 left-2 px-2 py-1 bg-secondary text-white text-xs font-medium rounded-full">
                {activity.tag}
              </span>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <h4 className="text-white font-bold text-sm">{activity.title}</h4>
              <p className="text-white/80 text-xs">{activity.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}