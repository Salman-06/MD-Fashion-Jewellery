'use server';

import {
  virtualTryOn,
  VirtualTryOnInput,
  VirtualTryOnOutput,
} from '@/ai/flows/virtual-try-on';
import {
  personalizedRecommendations,
  PersonalizedRecommendationsInput,
  PersonalizedRecommendationsOutput,
} from '@/ai/flows/personalized-recommendations';

type VirtualTryOnState = {
  result?: VirtualTryOnOutput;
  error?: string;
  timestamp?: number;
};

async function urlToDataUri(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image from ${url}. Status: ${response.status}`);
    }
    const blob = await response.blob();
    const buffer = Buffer.from(await blob.arrayBuffer());
    const base64 = buffer.toString('base64');
    return `data:${blob.type};base64,${base64}`;
  } catch (error) {
    console.error('Error converting URL to Data URI:', error);
    throw new Error('Could not process jewelry image.');
  }
}

export async function handleVirtualTryOn(
  prevState: VirtualTryOnState,
  formData: FormData
): Promise<VirtualTryOnState> {
  const userPhotoDataUri = formData.get('userPhotoDataUri') as string;
  const jewelryImageUrl = formData.get('jewelryImageUrl') as string;

  if (!userPhotoDataUri || !jewelryImageUrl) {
    return { error: 'Missing required images.' };
  }

  try {
    const jewelryDataUri = await urlToDataUri(jewelryImageUrl);

    const input: VirtualTryOnInput = {
      photoDataUri: userPhotoDataUri,
      jewelryDataUri,
    };

    const result = await virtualTryOn(input);
    return { result, timestamp: Date.now() };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unexpected error occurred.' };
  }
}

type RecommendationState = {
  result?: PersonalizedRecommendationsOutput;
  error?: string;
  timestamp?: number;
};

export async function getPersonalizedRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const userPreferences = formData.get('preferences') as string;
  const occasion = formData.get('occasion') as string;

  if (!userPreferences) {
    return { error: 'Please describe your preferences.' };
  }

  try {
    const input: PersonalizedRecommendationsInput = {
      userPreferences,
      pastInteractions:
        'Viewed gold necklaces, liked a vintage ring, previously purchased minimalist earrings.',
      occasion: occasion || undefined,
    };
    const result = await personalizedRecommendations(input);
    return { result, timestamp: Date.now() };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Could not generate recommendations.' };
  }
}
