'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating product descriptions based on keywords and attributes.
 *
 * It includes:
 * - `generateProductDescription`: The main function to generate product descriptions.
 * - `GenerateProductDescriptionInput`: The input type for the function.
 * - `GenerateProductDescriptionOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  keywords: z.string().describe('Keywords describing the product.'),
  attributes: z.string().describe('Attributes of the product.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling product description generated from the keywords and attributes.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating engaging product descriptions for e-commerce.
  Generate a compelling product description based on the following keywords and attributes:

  Keywords: {{{keywords}}}
  Attributes: {{{attributes}}}

  Description:`, // Ensure the 'Description:' key is present to guide the output
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
