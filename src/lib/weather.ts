import 'server-only';

const BASE_URL = 'https://api.weatherapi.com/v1';

async function fetchWeather(endpoint: string, params: Record<string, string>) {
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
        throw new Error("Missing WEATHER_API_KEY environment variable");
    }
    const url = new URL(`${BASE_URL}/${endpoint}.json`);
    url.searchParams.append('key', apiKey);
    for (const key in params) {
        url.searchParams.append(key, params[key]);
    }

    const res = await fetch(url.toString(), {
        next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!res.ok) {
        console.error(await res.text());
        throw new Error(`Failed to fetch weather data from ${url}`);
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
    const data = await fetchWeather('search', { q: query });
    return data as LocationSearchResult[];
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
    const data = await fetchWeather('forecast', { q: location, days: '10', aqi: 'no', alerts: 'no' });
    return data as WeatherData;
}
