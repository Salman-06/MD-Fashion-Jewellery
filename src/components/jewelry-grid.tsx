'use client';

import { Jewelry } from '@/lib/data';
import JewelryCard from './jewelry-card';

interface JewelryGridProps {
  jewelry: Jewelry[];
  onViewDetails: (item: Jewelry) => void;
  onTryOn: (item: Jewelry) => void;
}

export default function JewelryGrid({
  jewelry,
  onViewDetails,
  onTryOn,
}: JewelryGridProps) {
  if (jewelry.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-card">
        <div className="text-center">
          <h3 className="font-headline text-2xl">No Matches Found</h3>
          <p className="text-muted-foreground">
            Try adjusting your filters to discover more treasures.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {jewelry.map((item) => (
        <JewelryCard
          key={item.id}
          item={item}
          onViewDetails={() => onViewDetails(item)}
          onTryOn={() => onTryOn(item)}
        />
      ))}
    </div>
  );
}
