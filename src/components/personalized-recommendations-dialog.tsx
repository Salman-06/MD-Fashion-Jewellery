'use client';
import React, { useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getPersonalizedRecommendations } from '@/app/actions';
import { Sparkles, RefreshCw, ThumbsUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PersonalizedRecommendationsDialogProps {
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
          Finding Your Style...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export default function PersonalizedRecommendationsDialog({
  isOpen,
  onOpenChange,
}: PersonalizedRecommendationsDialogProps) {
  const [state, formAction] = useFormState(getPersonalizedRecommendations, {});
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Recommendation Failed',
        description: state.error,
      });
    }
  }, [state, toast]);
  
  const reset = () => {
    state.result = undefined;
    state.error = undefined;
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
        reset();
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Personalized Recommendations
          </DialogTitle>
          <DialogDescription>
            Tell us about your style, and our AI will suggest pieces you'll love.
          </DialogDescription>
        </DialogHeader>

        {state.result ? (
          <div className='space-y-4'>
            <Alert>
              <ThumbsUp className="h-4 w-4" />
              <AlertTitle>Here Are Your Matches!</AlertTitle>
              <AlertDescription>
                Based on your preferences, we think you'll adore these.
              </AlertDescription>
            </Alert>
            <ScrollArea className="h-72">
              <div className="space-y-4 pr-4">
              {state.result.recommendations.map((rec, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{rec.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm">{rec.description}</p>
                    <p className="text-xs text-muted-foreground border-l-2 border-primary pl-2 italic">
                      <strong>Reason:</strong> {rec.reason}
                    </p>
                  </CardContent>
                </Card>
              ))}
              </div>
            </ScrollArea>
             <Button onClick={reset} variant="outline" className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" />
                Start Over
            </Button>
          </div>
        ) : (
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="preferences">Your Style Preferences</Label>
              <Textarea
                id="preferences"
                name="preferences"
                placeholder="e.g., 'I love delicate gold necklaces', 'I prefer bold, modern silver rings', 'I'm looking for vintage-style earrings'"
                required
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="occasion">Occasion (Optional)</Label>
              <Input
                id="occasion"
                name="occasion"
                placeholder="e.g., 'A wedding', 'Everyday wear', 'A birthday gift'"
              />
            </div>
            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
