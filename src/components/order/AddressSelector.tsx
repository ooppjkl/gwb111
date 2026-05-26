import { MapPin, ChevronRight } from 'lucide-react';
import { addresses } from '@/data/mockData';
import { useCartStore } from '@/store/cartStore';
import { cn } from '@/utils/cn';

export function AddressSelector() {
  const selectedAddress = useCartStore((state) => state.selectedAddress);
  const setSelectedAddress = useCartStore((state) => state.setSelectedAddress);
  const currentAddress = selectedAddress || addresses[0];

  return (
    <div className="bg-white rounded-2xl mx-3 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
          <MapPin className="text-primary" size={20} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">{currentAddress.name}</span>
            <span className="text-gray-500 text-sm">{currentAddress.phone}</span>
            {currentAddress.tag && (
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                {currentAddress.tag}
              </span>
            )}
          </div>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">{currentAddress.address}</p>
        </div>
        
        <ChevronRight className="text-gray-400" size={20} />
      </div>
      
      <div className="flex gap-2 mt-3">
        {addresses.map((address) => (
          <button
            key={address.id}
            onClick={() => setSelectedAddress(address)}
            className={cn(
              'flex-1 px-3 py-2 rounded-xl text-xs transition-all duration-200',
              selectedAddress?.id === address.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {address.tag}
          </button>
        ))}
      </div>
    </div>
  );
}