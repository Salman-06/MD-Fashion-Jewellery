'use client';

import React, { useState, useMemo } from 'react';
import {
  jewelryData,
  Jewelry,
  JewelryType,
  JewelryCategory,
  JewelryStyle,
} from '@/lib/data';
import Header from './header';
import FilterPanel from './filter-panel';
import JewelryGrid from './jewelry-grid';
import Footer from './footer';
import ProductDetailDialog from './product-detail-dialog';
import VirtualTryOnDialog from './virtual-try-on-dialog';
import PersonalizedRecommendationsDialog from './personalized-recommendations-dialog';

export default function Lookbook() {
  const [filters, setFilters] = useState({
    type: 'Gold' as JewelryType,
    category: 'Necklaces' as JewelryCategory,
    style: 'All' as JewelryStyle,
  });

  const [selectedJewelry, setSelectedJewelry] = useState<Jewelry | null>(null);
  const [tryOnJewelry, setTryOnJewelry] = useState<Jewelry | null>(null);
  const [isRecsOpen, setIsRecsOpen] = useState(false);

  const filteredJewelry = useMemo(() => {
    return jewelryData.filter((item) => {
      const typeMatch = item.type === filters.type;
      const categoryMatch = item.category === filters.category;
      const styleMatch = filters.style === 'All' || item.style === filters.style;
      return typeMatch && categoryMatch && styleMatch;
    });
  }, [filters]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onOpenRecommendations={() => setIsRecsOpen(true)} />
      <main className="flex-1">
        <div className="container max-w-screen-2xl py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <FilterPanel filters={filters} setFilters={setFilters} />
            <div className="lg:col-span-3">
              <JewelryGrid
                jewelry={filteredJewelry}
                onViewDetails={setSelectedJewelry}
                onTryOn={setTryOnJewelry}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {selectedJewelry && (
        <ProductDetailDialog
          jewelry={selectedJewelry}
          isOpen={!!selectedJewelry}
          onOpenChange={() => setSelectedJewelry(null)}
          onTryOn={() => {
            setTryOnJewelry(selectedJewelry);
            setSelectedJewelry(null);
          }}
        />
      )}

      {tryOnJewelry && (
        <VirtualTryOnDialog
          jewelry={tryOnJewelry}
          isOpen={!!tryOnJewelry}
          onOpenChange={() => setTryOnJewelry(null)}
        />
      )}

      <PersonalizedRecommendationsDialog
        isOpen={isRecsOpen}
        onOpenChange={setIsRecsOpen}
      />
    </div>
  );
}
