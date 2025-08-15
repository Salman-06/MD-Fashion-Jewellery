'use server';

/**
 * @fileOverview AI-powered personalized jewelry recommendation flow.
 *
 * - personalizedRecommendations - A function that generates personalized jewelry recommendations based on user preferences and past interactions.
 * - PersonalizedRecommendationsInput - The input type for the personalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the personalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe("A description of the user's jewelry preferences (e.g., metal type, preferred stones, styles)."),
  pastInteractions: z
    .string()
    .describe('A summary of the user’s past interactions with the jewellery website (e.g. viewed items, purchases, liked items).'),
  occasion: z
    .string()
    .optional()
    .describe('Optional: The occasion for which the jewelry is intended (e.g., wedding, birthday, everyday wear).'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      name: z.string().describe('The name of the recommended jewelry item.'),
      description: z.string().describe('A short description of the jewelry item.'),
      reason: z.string().describe('The reason why this item is recommended to the user.'),
    })
  ).describe('A list of personalized jewelry recommendations.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function personalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert jewelry consultant specializing in personalized recommendations.

Based on the user's preferences, past interactions, and the occasion, provide a list of jewelry recommendations.

User Preferences: {{{userPreferences}}}
Past Interactions: {{{pastInteractions}}}
Occasion: {{#if occasion}}{{{occasion}}}{{else}}No specific occasion.{{/if}}

Consider the user's style, previous purchases, and any specific occasions to provide relevant and desirable recommendations.
Each recommendation should include the jewelry name, a brief description, and the reason for the recommendation.
Ensure that your response is well-structured and easy to understand.
`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
