import { tool } from 'ai';
import { z } from 'zod';
 
export const getWeather = tool({
  // TODO: Add a clear description for the AI to understand when to use this tool
  description: `Get the current weather conditions and temperature for a specific city.`,
 
  // TODO: Define the input schema using Zod
  // The tool needs a 'city' parameter (string)
  inputSchema: z.object({
    city: z.string().describe('The name of the city to get the weather for.'),
  }),
 
  // TODO: Implement the execute function
  // This function runs when the AI calls the tool
  execute: async ({ city }) => {
    // Implementation goes here
    const cityCoordinates: Record<string, { lat: number; lon: number }> = {
      'san francisco': { lat: 37.7749, lon: -122.4194 },
      'new york': { lat: 40.7128, lon: -74.006 },
      london: { lat: 51.5074, lon: -0.1278 },
      tokyo: { lat: 35.6762, lon: 139.6503 },
      paris: { lat: 48.8566, lon: 2.3522 },
      sydney: { lat: -33.8688, lon: 151.2093 },
    };

    const coords = cityCoordinates[city.toLowerCase()] || cityCoordinates['new york']; // Default to New York if city not found

    // Fetch weather data from Open-Meteo API
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`
    );
    const data = await response.json();

    return {
        city,
        temperature: data.current_weather.temperature,
        weatherCode: data.current_weather.weathercode,
    };
  },
});