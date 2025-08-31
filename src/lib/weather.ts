import 'server-only';

const BASE_URL = 'https://api.weatherapi.com/v1';

async function fetchWeather(endpoint: string, params: Record<string, string>) {
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
        throw new Error("Missing WEATHER_API_KEY environment variable. Please add it to your .env file. A paid plan is required for the 10-day forecast.");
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
        const errorData = await res.json();
        console.error(errorData);
        // WeatherAPI error for plan limit on forecast days
        if (errorData.error && errorData.error.code === 8000) {
             throw new Error(`Failed to fetch weather data: Your API plan may not support a 10-day forecast. Please check your WeatherAPI subscription.`);
        }
        throw new Error(`Failed to fetch weather data from ${url}: ${errorData.error.message}`);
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
    try {
        const data = await fetchWeather('search', { q: query });
        return data as LocationSearchResult[];
    } catch (error) {
        console.warn("Could not fetch locations, returning empty array. Is your WEATHER_API_KEY configured?", error);
        return [];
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
    try {
        const data = await fetchWeather('forecast', { q: location, days: '10', aqi: 'no', alerts: 'no' });
        return data as WeatherData;
    } catch (error) {
        console.warn("Could not fetch real weather data. This is expected if you don't have a WEATHER_API_KEY. Serving mock data instead.", error);
        return getMockWeatherData(location);
    }
}

function getMockWeatherData(location: string): WeatherData {
    const today = new Date();
    const forecastday: ForecastDay[] = Array.from({ length: 10 }).map((_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        return {
            date: date.toISOString().split('T')[0],
            day: {
                maxtemp_f: 70 + Math.sin(i) * 5,
                mintemp_f: 50 + Math.sin(i) * 5,
                maxtemp_c: 0,
                mintemp_c: 0,
                condition: { text: "Partly cloudy", icon: "//cdn.weatherapi.com/weather/64x64/day/116.png", code: 1003 },
            },
            hour: Array.from({ length: 24 }).map((_, h) => {
                const hourDate = new Date(date);
                hourDate.setHours(h);
                return {
                    time_epoch: Math.floor(hourDate.getTime() / 1000),
                    time: hourDate.toISOString(),
                    temp_f: 60 + Math.sin(i * 24 + h) * 10,
                    temp_c: 0,
                    humidity: 50 + Math.sin(i * 24 + h) * 10,
                    pressure_in: 30 + Math.cos(i * 24 + h) * 0.2,
                    will_it_rain: 0,
                }
            })
        }
    });

    return {
        location: {
            name: location === 'New York' ? 'New York' : location.split(',')[0],
            region: location === 'New York' ? 'New York' : '',
            country: 'United States',
        },
        current: {
            temp_f: 68,
            feelslike_f: 68,
            temp_c: 0,
            feelslike_c: 0,
            humidity: 55,
            precip_in: 0,
            condition: { text: "Sunny", icon: "//cdn.weatherapi.com/weather/64x64/day/113.png", code: 1000 },
            pressure_in: 30.01,
        },
        forecast: {
            forecastday
        }
    };
}