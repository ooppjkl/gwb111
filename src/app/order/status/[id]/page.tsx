import { ArrowLeft, MoreHorizontal } from 'lucide-react';
import { OrderStatusHeader } from '@/components/order/OrderStatusHeader';
import { RiderInfo } from '@/components/order/RiderInfo';
import { BottomNav } from '@/components/layout/BottomNav';
import Link from 'next/link';

export default function OrderStatusPage() {
  return (
    <div className="page-container">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/order/confirm" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <h1 className="font-bold text-gray-800">订单状态</h1>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <MoreHorizontal size={20} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="content-wrapper pt-14">
        <OrderStatusHeader />
        <RiderInfo />
      </div>
      
      <BottomNav currentPage="order" />
    </div>
  );
}