'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  JewelryType,
  JewelryCategory,
  JewelryStyle,
} from '@/lib/data';

interface FilterPanelProps {
  filters: {
    type: JewelryType;
    category: JewelryCategory;
    style: JewelryStyle;
  };
  setFilters: React.Dispatch<
    React.SetStateAction<{
      type: JewelryType;
      category: JewelryCategory;
      style: JewelryStyle;
    }>
  >;
}

const jewelryTypes: JewelryType[] = ['Gold', 'Imitation'];
const jewelryCategories: JewelryCategory[] = [
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Rings',
];
const jewelryStyles: JewelryStyle[] = ['All', 'Modern', 'Vintage', 'Minimalist'];

export default function FilterPanel({ filters, setFilters }: FilterPanelProps) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Filter Collection</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-semibold">Jewellery Type</Label>
          <RadioGroup
            value={filters.type}
            onValueChange={(value: JewelryType) =>
              setFilters((prev) => ({ ...prev, type: value }))
            }
            className="flex gap-4"
          >
            {jewelryTypes.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <RadioGroupItem value={type} id={`type-${type}`} />
                <Label htmlFor={`type-${type}`}>{type}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label className="text-base font-semibold">Category</Label>
          <RadioGroup
            value={filters.category}
            onValueChange={(value: JewelryCategory) =>
              setFilters((prev) => ({ ...prev, category: value }))
            }
            className="flex gap-4"
          >
            {jewelryCategories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <RadioGroupItem value={category} id={`cat-${category}`} />
                <Label htmlFor={`cat-${category}`}>{category}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label htmlFor="style-select" className="text-base font-semibold">
            Style
          </Label>
          <Select
            value={filters.style}
            onValueChange={(value: JewelryStyle) =>
              setFilters((prev) => ({ ...prev, style: value }))
            }
          >
            <SelectTrigger id="style-select">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              {jewelryStyles.map((style) => (
                <SelectItem key={style} value={style}>
                  {style}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
