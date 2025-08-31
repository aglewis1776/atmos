import 'server-only';

const BASE_URL = 'https://api.weatherapi.com/v1';

async function fetchWeather(endpoint: string, params: Record<string, string>) {
    const apiKey = process.env.WEATHER_API_KEY;
    // The API key check is now in getWeatherData, so this function assumes it exists.
    const url = new URL(`${BASE_URL}/${endpoint}.json`);
    url.searchParams.append('key', apiKey!);
    for (const key in params) {
        url.searchParams.append(key, params[key]);
    }

    const res = await fetch(url.toString(), {
        next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!res.ok) {
        const errorData = await res.json();
        console.error("Weather API Error:", errorData);
        throw new Error(`Failed to fetch weather data: ${errorData.error.message}`);
    }
    return res.json();
}

export interface LocationSearchResult {
    id: number;
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    url: string;
}

export async function searchLocations(query: string): Promise<LocationSearchResult[]> {
    if (!query) return [];
    // If no API key, we can't search. Return empty array.
    if (!process.env.WEATHER_API_KEY) {
        console.warn("Could not fetch locations, WEATHER_API_KEY is not configured.");
        return [];
    }
    try {
        const data = await fetchWeather('search', { q: query });
        return data as LocationSearchResult[];
    } catch (error) {
        console.error("Location search failed:", error);
        return []; // Return empty on error to avoid breaking the UI.
    }
}

export interface CurrentWeather {
    temp_f: number;
    temp_c: number;
    feelslike_f: number;
    feelslike_c: number;

    humidity: number;
    precip_in: number;
    condition: {
        text: string;
        icon: string;
        code: number;
    };
    pressure_in: number;
}

export interface ForecastDay {
    date: string;
    day: {
        maxtemp_f: number;
        maxtemp_c: number;
        mintemp_f: number;
        mintemp_c: number;
        condition: {
            text: string;
            icon: string;
            code: number;
        };
    };
    hour: {
        time_epoch: number;
        time: string;
        temp_f: number;
        temp_c: number;
        humidity: number;
        pressure_in: number;
        will_it_rain: number;
    }[];
}

interface WeatherData {
    location: {
        name: string;
        region: string;
        country: string;
    };
    current: CurrentWeather;
    forecast: {
        forecastday: ForecastDay[];
    };
}


export async function getWeatherData(location: string = 'New York'): Promise<WeatherData> {
    if (!process.env.WEATHER_API_KEY) {
        // This is a critical error. The app cannot function without the API key.
        // We throw an error here to be caught by the page component.
        throw new Error("Missing WEATHER_API_KEY environment variable. Please add it to your .env file.");
    }
    
    // The try/catch is removed here. Errors from fetchWeather will now propagate
    // up to the page component that calls this function.
    const data = await fetchWeather('forecast', { q: location, days: '3', aqi: 'no', alerts: 'no' });
    return data as WeatherData;
}
