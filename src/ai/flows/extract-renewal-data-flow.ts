'use server';
/**
 * @fileOverview An AI assistant for extracting renewal data from text.
 *
 * - extractRenewalData - A function that extracts renewal item details from raw text.
 * - ExtractRenewalDataInput - The input type for the extractRenewalData function.
 * - ExtractRenewalDataOutput - The return type for the extractRenewalData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractRenewalDataInputSchema = z.object({
  rawText: z
    .string()
    .describe(
      'The raw text from a renewal email or receipt containing information about a renewal item.'
    ),
});
export type ExtractRenewalDataInput = z.infer<typeof ExtractRenewalDataInputSchema>;

const ExtractRenewalDataOutputSchema = z.object({
  itemName: z.string().describe('The name of the renewal item.'),
  itemType: z
    .enum(['domain', 'ssl', 'payment'])
    .describe('The type of the renewal item (domain, SSL, or payment).'),
  renewalDate: z
    .string()
    .describe(
      'The expiration or renewal date of the item in ISO 8601 format (YYYY-MM-DD).'
    ),
  provider: z
    .string()
    .describe('The service provider or vendor for the renewal item.'),
});
export type ExtractRenewalDataOutput = z.infer<typeof ExtractRenewalDataOutputSchema>;

export async function extractRenewalData(
  input: ExtractRenewalDataInput
): Promise<ExtractRenewalDataOutput> {
  return extractRenewalDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractRenewalDataPrompt',
  input: {schema: ExtractRenewalDataInputSchema},
  output: {schema: ExtractRenewalDataOutputSchema},
  prompt: `You are an expert assistant for extracting renewal item details from text. Your task is to carefully read the provided raw text, which might be from an email or receipt, and identify the following key details:
- The name of the renewal item.
- Its type, which must be one of 'domain', 'ssl', or 'payment'. Infer the type based on the context of the text (e.g., 'domain registration', 'SSL certificate', 'subscription payment').
- The expiration or renewal date, formatted as YYYY-MM-DD.
- The service provider or vendor associated with the item.

Extract these details from the following text and format them exactly according to the output schema.

Raw Text: {{{rawText}}}`,
});

const extractRenewalDataFlow = ai.defineFlow(
  {
    name: 'extractRenewalDataFlow',
    inputSchema: ExtractRenewalDataInputSchema,
    outputSchema: ExtractRenewalDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to extract renewal data.');
    }
    return output;
  }
);
