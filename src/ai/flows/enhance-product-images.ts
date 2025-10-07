'use server';

/**
 * @fileOverview This file defines a Genkit flow for enhancing product images using AI.
 *
 * - enhanceProductImage - An async function that takes a product image as input and returns an enhanced version.
 * - EnhanceProductImageInput - The input type for the enhanceProductImage function, specifying the image data URI.
 * - EnhanceProductImageOutput - The output type for the enhanceProductImage function, providing the enhanced image data URI.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceProductImageInputSchema = z.object({
  productPhotoDataUri: z
    .string()
    .describe(
      'A product photo as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
});
export type EnhanceProductImageInput = z.infer<typeof EnhanceProductImageInputSchema>;

const EnhanceProductImageOutputSchema = z.object({
  enhancedPhotoDataUri: z.string().describe('The enhanced product photo as a data URI.'),
});
export type EnhanceProductImageOutput = z.infer<typeof EnhanceProductImageOutputSchema>;

export async function enhanceProductImage(
  input: EnhanceProductImageInput
): Promise<EnhanceProductImageOutput> {
  return enhanceProductImageFlow(input);
}

const enhanceProductImagePrompt = ai.definePrompt({
  name: 'enhanceProductImagePrompt',
  input: {schema: EnhanceProductImageInputSchema},
  output: {schema: EnhanceProductImageOutputSchema},
  prompt: [
    {
      media: {url: '{{{productPhotoDataUri}}}'},
    },
    {
      text: 'Enhance this product image to improve its resolution and lighting, making it look as professional as possible.',
    },
  ],
  model: 'googleai/gemini-2.5-flash-image-preview',
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

const enhanceProductImageFlow = ai.defineFlow(
  {
    name: 'enhanceProductImageFlow',
    inputSchema: EnhanceProductImageInputSchema,
    outputSchema: EnhanceProductImageOutputSchema,
  },
  async input => {
    const {media} = await enhanceProductImagePrompt(input);

    return {
      enhancedPhotoDataUri: media!.url,
    };
  }
);
