import 'server-only';

const BASE_URL = 'https://api.weatherapi.com/v1';

async function fetchWeather(endpoint: string, location: string) {
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) {
        throw new Error("Missing WEATHER_API_KEY environment variable");
    }
    const url = `${BASE_URL}/${endpoint}.json?key=${apiKey}&q=${location}&days=10&aqi=no&alerts=no`;
    const res = await fetch(url, {
        next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!res.ok) {
        console.error(await res.text());
        throw new Error(`Failed to fetch weather data from ${url}`);
    }
    return res.json();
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
    const data = await fetchWeather('forecast', location);
    return data as WeatherData;
}
