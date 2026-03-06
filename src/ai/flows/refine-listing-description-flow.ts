'use server';
/**
 * @fileOverview This file implements a Genkit flow to refine and expand a short listing description into a more detailed and engaging version.
 *
 * - refineListingDescription - A function that handles the listing description refinement process.
 * - RefineListingDescriptionInput - The input type for the refineListingDescription function.
 * - RefineListingDescriptionOutput - The return type for the refineListingDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineListingDescriptionInputSchema = z.object({
  shortDescription: z
    .string()
    .describe('A short, initial description of the listing.'),
});
export type RefineListingDescriptionInput = z.infer<
  typeof RefineListingDescriptionInputSchema
>;

const RefineListingDescriptionOutputSchema = z.object({
  refinedDescription: z
    .string()
    .describe(
      'An expanded, detailed, and engaging description of the listing.'
    ),
});
export type RefineListingDescriptionOutput = z.infer<
  typeof RefineListingDescriptionOutputSchema
>;

export async function refineListingDescription(
  input: RefineListingDescriptionInput
): Promise<RefineListingDescriptionOutput> {
  return refineListingDescriptionFlow(input);
}

const refineListingDescriptionPrompt = ai.definePrompt({
  name: 'refineListingDescriptionPrompt',
  input: {schema: RefineListingDescriptionInputSchema},
  output: {schema: RefineListingDescriptionOutputSchema},
  prompt: `You are an expert copywriter for classified listings. Your task is to take a short, initial description and expand it into a detailed, engaging, and SEO-friendly listing description.

Make sure the refined description is compelling, highlights key features and benefits, and encourages potential customers to learn more or make an inquiry.

Initial Description: {{{shortDescription}}}`,
});

const refineListingDescriptionFlow = ai.defineFlow(
  {
    name: 'refineListingDescriptionFlow',
    inputSchema: RefineListingDescriptionInputSchema,
    outputSchema: RefineListingDescriptionOutputSchema,
  },
  async (input) => {
    const {output} = await refineListingDescriptionPrompt(input);
    return output!;
  }
);
