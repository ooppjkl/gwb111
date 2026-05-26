'use client';

import { SearchBar } from '@/components/home/SearchBar';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ActivityBanner } from '@/components/home/ActivityBanner';
import { ActivityCarousel } from '@/components/home/ActivityCarousel';
import { StoreList } from '@/components/home/StoreList';
import { BottomNav } from '@/components/layout/BottomNav';

export default function HomePage() {
  return (
    <div className="page-container">
      <div className="content-wrapper">
        <SearchBar />
        <CategoryGrid />
        <ActivityBanner />
        <ActivityCarousel />
        <StoreList />
      </div>
      <BottomNav currentPage="home" />
    </div>
  );
}