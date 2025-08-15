'use client';

import Image from 'next/image';
import { Jewelry } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, Sparkles } from 'lucide-react';

interface JewelryCardProps {
  item: Jewelry;
  onViewDetails: () => void;
  onTryOn: () => void;
}

export default function JewelryCard({
  item,
  onViewDetails,
  onTryOn,
}: JewelryCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="aspect-square w-full overflow-hidden">
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={600}
            height={600}
            data-ai-hint={item.imageAiHint}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="mb-2 font-headline text-xl">{item.name}</CardTitle>
        <p className="text-primary font-bold">
          ${item.price.toLocaleString()}
        </p>
      </CardContent>
      <CardFooter className="flex gap-2 p-4 pt-0">
        <Button onClick={onViewDetails} variant="secondary" className="w-full">
          <Eye className="mr-2 h-4 w-4" />
          Details
        </Button>
        <Button onClick={onTryOn} className="w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          Try On
        </Button>
      </CardFooter>
    </Card>
  );
}
