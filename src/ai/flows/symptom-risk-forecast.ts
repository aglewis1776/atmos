'use server';
/**
 * @fileOverview Provides a symptom risk forecast based on learned sensitivities.
 *
 * - symptomRiskForecast - A function that generates a symptom risk forecast.
 * - SymptomRiskForecastInput - The input type for the symptomRiskForecast function.
 * - SymptomRiskForecastOutput - The return type for the symptomRiskForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomRiskForecastInputSchema = z.object({
  weatherData: z.string().describe('Current and forecast weather data including temperature, humidity, pressure, and rate of pressure change.'),
  symptomJournal: z.string().describe('A summary of the user\u2019s symptom journal entries, including symptoms, intensity, and any notes about what helped.'),
  userFactors: z.object({
    temperature: z.boolean().describe('Whether temperature affects the user.'),
    humidity: z.boolean().describe('Whether humidity affects the user.'),
    pressure: z.boolean().describe('Whether absolute pressure affects the user.'),
    rateOfPressureChange: z.boolean().describe('Whether the rate of pressure change affects the user.'),
  }).describe('Factors that impact the user'),
});
export type SymptomRiskForecastInput = z.infer<typeof SymptomRiskForecastInputSchema>;

const SymptomRiskForecastOutputSchema = z.object({
  riskForecast: z.string().describe('A forecast of symptom risk level (e.g., low, moderate, high) and associated advice based on learned sensitivities.'),
});
export type SymptomRiskForecastOutput = z.infer<typeof SymptomRiskForecastOutputSchema>;

export async function symptomRiskForecast(input: SymptomRiskForecastInput): Promise<SymptomRiskForecastOutput> {
  return symptomRiskForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomRiskForecastPrompt',
  input: {schema: SymptomRiskForecastInputSchema},
  output: {schema: SymptomRiskForecastOutputSchema},
  prompt: `You are an AI assistant designed to generate a symptom risk forecast based on weather data and a user\u2019s symptom journal.

  Analyze the following weather data and symptom journal to predict the user's symptom risk level (low, moderate, or high).

  Weather Data: {{{weatherData}}}
  Symptom Journal: {{{symptomJournal}}}
  User Factors: Temperature: {{{userFactors.temperature}}}, Humidity: {{{userFactors.humidity}}}, Pressure: {{{userFactors.pressure}}}, Rate of Pressure Change: {{{userFactors.rateOfPressureChange}}}

  Based on the user's sensitivities and upcoming weather patterns, generate a risk forecast and advice for the user.
  The advice needs to be based on notes the user has previously entered in their symptom journal, such as "drinking extra water helped".
  If the journal is empty provide generic advice instead.

  Format your response as follows:
  Risk Forecast: [risk level]
  Advice: [personalized advice based on the user's journal and weather forecast]
  `,
});

const symptomRiskForecastFlow = ai.defineFlow(
  {
    name: 'symptomRiskForecastFlow',
    inputSchema: SymptomRiskForecastInputSchema,
    outputSchema: SymptomRiskForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
