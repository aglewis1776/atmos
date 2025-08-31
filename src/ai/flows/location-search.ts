'use server';
/**
 * @fileOverview A location search tool that uses the WeatherAPI to find locations by name or zip code.
 *
 * - searchLocations - A function that searches for locations.
 * - LocationSearchInput - The input type for the searchLocations function.
 * - LocationSearchOutput - The return type for the searchLocations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchLocations as weatherApiSearch } from '@/lib/weather';

const LocationSearchInputSchema = z.object({
  query: z.string().describe('The search query for a location (e.g., city name or ZIP code).'),
});
export type LocationSearchInput = z.infer<typeof LocationSearchInputSchema>;

const LocationSchema = z.object({
    id: z.number(),
    name: z.string(),
    region: z.string(),
    country: z.string(),
    lat: z.number(),
    lon: z.number(),
    url: z.string(),
});

const LocationSearchOutputSchema = z.array(LocationSchema);
export type LocationSearchOutput = z.infer<typeof LocationSearchOutputSchema>;

export async function searchLocations(input: LocationSearchInput): Promise<LocationSearchOutput> {
  return searchLocationsFlow(input);
}

const searchLocationsFlow = ai.defineFlow(
  {
    name: 'searchLocationsFlow',
    inputSchema: LocationSearchInputSchema,
    outputSchema: LocationSearchOutputSchema,
  },
  async ({ query }) => {
    if (!query) {
        return [];
    }
    const locations = await weatherApiSearch(query);
    return locations;
  }
);
