'use server';
/**
 * @fileOverview A Genkit flow for generating SEO-optimized meta descriptions for blog posts.
 *
 * - aiGenerateBlogPostMeta - A function that handles the generation of blog post meta descriptions.
 * - AIGenerateBlogPostMetaInput - The input type for the aiGenerateBlogPostMeta function.
 * - AIGenerateBlogPostMetaOutput - The return type for the aiGenerateBlogPostMeta function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIGenerateBlogPostMetaInputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  contentSummary: z.string().describe('A summary or excerpt of the blog post content.'),
});
export type AIGenerateBlogPostMetaInput = z.infer<typeof AIGenerateBlogPostMetaInputSchema>;

const AIGenerateBlogPostMetaOutputSchema = z.object({
  metaDescription: z
    .string()
    .describe('An SEO-optimized meta description for the blog post.'),
});
export type AIGenerateBlogPostMetaOutput = z.infer<typeof AIGenerateBlogPostMetaOutputSchema>;

export async function aiGenerateBlogPostMeta(
  input: AIGenerateBlogPostMetaInput
): Promise<AIGenerateBlogPostMetaOutput> {
  return aiGenerateBlogPostMetaFlow(input);
}

const aiGenerateBlogPostMetaPrompt = ai.definePrompt({
  name: 'aiGenerateBlogPostMetaPrompt',
  input: { schema: AIGenerateBlogPostMetaInputSchema },
  output: { schema: AIGenerateBlogPostMetaOutputSchema },
  prompt: `You are an expert SEO content writer. Your task is to create a concise, compelling, and SEO-optimized meta description for a blog post.

The meta description should be between 120 and 150 characters long, include relevant keywords, and entice users to click.

Blog Post Title: {{{title}}}
Blog Post Content Summary: {{{contentSummary}}}

Generate the meta description based on the provided title and content summary.`, 
});

const aiGenerateBlogPostMetaFlow = ai.defineFlow(
  {
    name: 'aiGenerateBlogPostMetaFlow',
    inputSchema: AIGenerateBlogPostMetaInputSchema,
    outputSchema: AIGenerateBlogPostMetaOutputSchema,
  },
  async (input) => {
    const { output } = await aiGenerateBlogPostMetaPrompt(input);
    if (!output) {
      throw new Error('Failed to generate meta description.');
    }
    return output;
  }
);
