'use client';

import Image from 'next/image';
import { Jewelry } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sparkles } from 'lucide-react';

interface ProductDetailDialogProps {
  jewelry: Jewelry;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onTryOn: () => void;
}

export default function ProductDetailDialog({
  jewelry,
  isOpen,
  onOpenChange,
  onTryOn,
}: ProductDetailDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg">
            <Image
              src={jewelry.imageUrl}
              alt={jewelry.name}
              width={800}
              height={800}
              data-ai-hint={jewelry.imageAiHint}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{jewelry.type}</Badge>
                <Badge variant="secondary">{jewelry.category}</Badge>
                <Badge variant="secondary">{jewelry.style}</Badge>
              </div>
              <DialogTitle className="mt-2 font-headline text-4xl">
                {jewelry.name}
              </DialogTitle>
              <p className="text-2xl font-bold text-primary">
                ${jewelry.price.toLocaleString()}
              </p>
              <DialogDescription className="text-base">
                {jewelry.description}
              </DialogDescription>
            </DialogHeader>
            <Separator className="my-4" />
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold">Materials</h4>
                <p className="text-muted-foreground">{jewelry.materials}</p>
              </div>
              <div>
                <h4 className="font-bold">Craftsmanship</h4>
                <p className="text-muted-foreground">{jewelry.craftsmanship}</p>
              </div>
              <div>
                <h4 className="font-bold">Styling Tips</h4>
                <p className="text-muted-foreground">{jewelry.stylingTips}</p>
              </div>
            </div>
            <Button onClick={onTryOn} className="mt-auto w-full">
              <Sparkles className="mr-2 h-4 w-4" />
              Virtual Try-On
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
