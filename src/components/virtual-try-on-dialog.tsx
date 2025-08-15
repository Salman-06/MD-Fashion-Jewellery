'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useFormState, useFormStatus } from 'react-dom';
import { Jewelry } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { handleVirtualTryOn } from '@/app/actions';
import { Upload, Sparkles, AlertCircle, X, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

interface VirtualTryOnDialogProps {
  jewelry: Jewelry;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Try It On
        </>
      )}
    </Button>
  );
}

export default function VirtualTryOnDialog({
  jewelry,
  isOpen,
  onOpenChange,
}: VirtualTryOnDialogProps) {
  const [state, formAction] = useFormState(handleVirtualTryOn, {});
  const { toast } = useToast();
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Virtual Try-On Failed',
        description: state.error,
      });
    }
  }, [state, toast]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const reset = () => {
    setUserPhoto(null);
    state.result = undefined;
    state.error = undefined;
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
        reset();
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Virtual Try-On</DialogTitle>
          <DialogDescription>
            See how the "{jewelry.name}" looks on you. Upload a photo to begin.
          </DialogDescription>
        </DialogHeader>

        {state.result ? (
          <div className="space-y-4">
            <div className="aspect-square w-full overflow-hidden rounded-lg border">
              <Image
                src={state.result.modifiedPhotoDataUri}
                alt={`Virtual try-on of ${jewelry.name}`}
                width={400}
                height={400}
                className="h-full w-full object-cover"
              />
            </div>
            <Button onClick={reset} variant="outline" className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Another Photo
            </Button>
          </div>
        ) : (
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="jewelryImageUrl" value={jewelry.imageUrl} />
            <input type="hidden" name="userPhotoDataUri" value={userPhoto || ''} />

            <div className="space-y-2">
                <label htmlFor="user-photo-upload" className="font-medium">Your Photo</label>
                <Input id="user-photo-upload" ref={fileInputRef} name="userPhoto" type="file" accept="image/*" required onChange={handleFileChange} />
            </div>

            {userPhoto && (
                <div className="relative aspect-square w-full overflow-hidden rounded-lg border">
                    <Image src={userPhoto} alt="Your uploaded photo" layout="fill" objectFit="cover" />
                    <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => setUserPhoto(null)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}
            
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Photo Guidelines</AlertTitle>
              <AlertDescription>
                For best results, use a clear, forward-facing portrait with good lighting.
              </AlertDescription>
            </Alert>

            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
