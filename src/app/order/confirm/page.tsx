'use client';

import { ArrowLeft, Headphones } from 'lucide-react';
import { AddressSelector } from '@/components/order/AddressSelector';
import { DeliveryOptions } from '@/components/order/DeliveryOptions';
import { OrderItems } from '@/components/order/OrderItems';
import { FeeBreakdown } from '@/components/order/FeeBreakdown';
import { OrderBottom } from '@/components/order/OrderBottom';
import { BottomNav } from '@/components/layout/BottomNav';
import { useState } from 'react';
import Link from 'next/link';

export default function ConfirmOrderPage() {
  const [deliveryOption, setDeliveryOption] = useState('timely');

  return (
    <div className="page-container">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/store/5" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <h1 className="font-bold text-gray-800">确认订单</h1>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Headphones size={20} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="content-wrapper pt-14 pb-20">
        <AddressSelector />
        <DeliveryOptions selectedOption={deliveryOption} onSelect={setDeliveryOption} />
        <OrderItems />
        <FeeBreakdown />
      </div>
      
      <OrderBottom />
      <BottomNav currentPage="cart" />
    </div>
  );
}