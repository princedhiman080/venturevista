'use server';
/**
 * @fileOverview An AI agent that suggests SEO-optimized titles and compelling short descriptions for business listings.
 *
 * - suggestListingContent - A function that handles the content suggestion process.
 * - SuggestListingContentInput - The input type for the suggestListingContent function.
 * - SuggestListingContentOutput - The return type for the suggestListingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestListingContentInputSchema = z.object({
  businessName: z.string().describe('The name of the business for the listing.'),
  category: z.string().describe('The category of the business listing.'),
});
export type SuggestListingContentInput = z.infer<typeof SuggestListingContentInputSchema>;

const SuggestListingContentOutputSchema = z.object({
  seoTitle: z
    .string()
    .describe('An SEO-optimized title for the listing, typically 50-60 characters.'),
  shortDescription: z
    .string()
    .describe('A compelling short description for the listing, typically 150-160 characters.'),
});
export type SuggestListingContentOutput = z.infer<typeof SuggestListingContentOutputSchema>;

export async function suggestListingContent(
  input: SuggestListingContentInput
): Promise<SuggestListingContentOutput> {
  return suggestListingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestListingContentPrompt',
  input: {schema: SuggestListingContentInputSchema},
  output: {schema: SuggestListingContentOutputSchema},
  prompt: `You are an expert in SEO and marketing copy. Your task is to generate an SEO-optimized title and a compelling short description for a business listing.

Here is the information about the business:
Business Name: {{{businessName}}}
Category: {{{category}}}

Ensure the SEO title is concise and impactful (around 50-60 characters) and the short description is engaging and informative (around 150-160 characters) to attract users and improve search engine visibility.`,
});

const suggestListingContentFlow = ai.defineFlow(
  {
    name: 'suggestListingContentFlow',
    inputSchema: SuggestListingContentInputSchema,
    outputSchema: SuggestListingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
