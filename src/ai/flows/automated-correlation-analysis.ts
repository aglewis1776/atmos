'use server';

/**
 * @fileOverview Implements the automated correlation analysis of user journal entries and historical weather data to identify specific weather triggers.
 *
 * - analyzeCorrelation - A function that performs the correlation analysis.
 * - CorrelationAnalysisInput - The input type for the analyzeCorrelation function.
 * - CorrelationAnalysisOutput - The return type for the analyzeCorrelation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CorrelationAnalysisInputSchema = z.object({
  journalEntries: z.string().describe('The user journal entries.'),
  historicalWeatherData: z.string().describe('Historical weather data.'),
  symptoms: z.array(z.string()).describe('List of symptoms to analyze'),
});
export type CorrelationAnalysisInput = z.infer<typeof CorrelationAnalysisInputSchema>;

const CorrelationAnalysisOutputSchema = z.object({
  insights: z.string().describe('The insights from the correlation analysis.'),
});
export type CorrelationAnalysisOutput = z.infer<typeof CorrelationAnalysisOutputSchema>;

export async function analyzeCorrelation(input: CorrelationAnalysisInput): Promise<CorrelationAnalysisOutput> {
  return analyzeCorrelationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'correlationAnalysisPrompt',
  input: {schema: CorrelationAnalysisInputSchema},
  output: {schema: CorrelationAnalysisOutputSchema},
  prompt: `Analyze the following user journal entries and historical weather data to identify correlations between weather conditions and reported symptoms.

Journal Entries: {{{journalEntries}}}

Historical Weather Data: {{{historicalWeatherData}}}

Symptoms to analyze: {{#each symptoms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Provide insights into potential weather triggers for the user's symptoms. Focus on identifying patterns and relationships between specific weather conditions and symptom occurrence.

Output the insights in a readable format.
`,
});

const analyzeCorrelationFlow = ai.defineFlow(
  {
    name: 'analyzeCorrelationFlow',
    inputSchema: CorrelationAnalysisInputSchema,
    outputSchema: CorrelationAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
