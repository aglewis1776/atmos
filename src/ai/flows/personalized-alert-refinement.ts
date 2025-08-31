'use server';
/**
 * @fileOverview A tool for refining personalized weather alerts based on user symptom journal entries and 'what helped' notes.
 *
 * - refineAlert - A function that refines a weather alert based on user input.
 * - RefineAlertInput - The input type for the refineAlert function.
 * - RefineAlertOutput - The return type for the refineAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineAlertInputSchema = z.object({
  weatherForecast: z.string().describe('The upcoming weather forecast.'),
  userNotes: z.string().describe('The user provided notes about what helped them in similar weather conditions.'),
  symptoms: z.string().describe('The symptoms the user experienced in the past weather conditions.'),
});
export type RefineAlertInput = z.infer<typeof RefineAlertInputSchema>;

const RefineAlertOutputSchema = z.object({
  refinedAlert: z.string().describe('The refined weather alert incorporating user-specific strategies.'),
});
export type RefineAlertOutput = z.infer<typeof RefineAlertOutputSchema>;

export async function refineAlert(input: RefineAlertInput): Promise<RefineAlertOutput> {
  return refineAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineAlertPrompt',
  input: {schema: RefineAlertInputSchema},
  output: {schema: RefineAlertOutputSchema},
  prompt: `You are an AI assistant specializing in refining weather alerts for users with weather sensitivities.

  Based on the following weather forecast, the user's notes on what helped them previously, and their reported symptoms, generate a refined and personalized weather alert.

  Weather Forecast: {{{weatherForecast}}}
  User Notes: {{{userNotes}}}
  Symptoms: {{{symptoms}}}

  Refined Alert:`, // The prompt now includes all necessary information
});

const refineAlertFlow = ai.defineFlow(
  {
    name: 'refineAlertFlow',
    inputSchema: RefineAlertInputSchema,
    outputSchema: RefineAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
