'use client';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenRecommendations: () => void;
}

export default function Header({ onOpenRecommendations }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center gap-4">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-medium text-foreground">
            MD Jewellery Lookbook
          </h1>
        </div>
        <Button onClick={onOpenRecommendations} variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          Personalized Recommendations
        </Button>
      </div>
    </header>
  );
}
