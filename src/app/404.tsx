import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/common/Button';
import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Home size={40} className="text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">页面未找到</h1>
        <p className="text-gray-500 mb-8">抱歉，您访问的页面不存在</p>
        <Link href="/">
          <Button>
            <ArrowLeft size={18} className="mr-2" />
            返回首页
          </Button>
        </Link>
      </div>
    </div>
  );
}