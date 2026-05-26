'use client';

import { ArrowLeft, MoreHorizontal } from 'lucide-react';
import { MerchantHeader } from '@/components/merchant/MerchantHeader';
import { ProcessSteps } from '@/components/merchant/ProcessSteps';
import { RegistrationForm } from '@/components/merchant/RegistrationForm';
import { Services } from '@/components/merchant/Services';
import { ContactInfo } from '@/components/merchant/ContactInfo';
import { BottomNav } from '@/components/layout/BottomNav';
import Link from 'next/link';

export default function MerchantRegisterPage() {
  return (
    <div className="page-container">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <h1 className="font-bold text-gray-800">商家入驻</h1>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <MoreHorizontal size={20} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="content-wrapper pt-14">
        <MerchantHeader />
        <ProcessSteps />
        <RegistrationForm />
        <Services />
        <ContactInfo />
      </div>
      
      <BottomNav currentPage="register" />
    </div>
  );
}