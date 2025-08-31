'use server';
/**
 * @fileOverview Generates a 24-hour pressure forecast summary.
 *
 * - generatePressureForecastSummary - A function that generates the summary.
 * - PressureForecastSummaryInput - The input type for the function.
 * - PressureForecastSummaryOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PressureForecastSummaryInputSchema = z.object({
  hourlyPressureData: z.string().describe('A JSON string of hourly pressure data for the next 24 hours. Each object should have `time` and `pressure` properties.'),
});
export type PressureForecastSummaryInput = z.infer<typeof PressureForecastSummaryInputSchema>;

const PressureForecastSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise, human-readable summary of the pressure forecast for the next 24 hours.'),
});
export type PressureForecastSummaryOutput = z.infer<typeof PressureForecastSummaryOutputSchema>;

export async function generatePressureForecastSummary(input: PressureForecastSummaryInput): Promise<PressureForecastSummaryOutput> {
  return pressureForecastSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pressureForecastSummaryPrompt',
  input: {schema: PressureForecastSummaryInputSchema},
  output: {schema: PressureForecastSummaryOutputSchema},
  prompt: `You are a meteorological AI assistant. Analyze the following hourly pressure data for the next 24 hours and generate a concise, human-readable summary.

  Identify significant pressure drops or rises, their timing, and potential causes (e.g., "due to an approaching cold front"). The summary should focus on the timing and cause of pressure changes, rather than exact numerical values.

  Hourly Pressure Data:
  {{{hourlyPressureData}}}

  Generate a summary of the forecast. For example: "A storm system will move through this afternoon, causing a noticeable drop in pressure around 2pm, followed by a gradual rise this evening."
  `,
});

const pressureForecastSummaryFlow = ai.defineFlow(
  {
    name: 'pressureForecastSummaryFlow',
    inputSchema: PressureForecastSummaryInputSchema,
    outputSchema: PressureForecastSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
