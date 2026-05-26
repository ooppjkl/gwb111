'use client';

import { ArrowLeft, Share2 } from 'lucide-react';
import { StoreHeader } from '@/components/store/StoreHeader';
import { CategoryTabs } from '@/components/store/CategoryTabs';
import { ProductList } from '@/components/store/ProductList';
import { CartBottom } from '@/components/store/CartBottom';
import { stores, products, productCategories } from '@/data/mockData';
import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function StorePage() {
  const params = useParams<{ id: string }>();
  const store = useMemo(() => stores.find((s) => s.id === params.id) || stores[4], [params.id]);
  const storeProducts = useMemo(() => products[params.id || '5'] || products['5'], [params.id]);
  const [activeCategory, setActiveCategory] = useState(productCategories[0]);

  const filteredProducts = storeProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="page-container">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <h1 className="font-bold text-gray-800">商家详情</h1>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Share2 size={20} className="text-gray-700" />
          </button>
        </div>
      </div>
      
      <div className="content-wrapper pt-14">
        <StoreHeader store={store} />
        <CategoryTabs
          categories={productCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ProductList products={filteredProducts} />
      </div>
      
      <CartBottom />
    </div>
  );
}