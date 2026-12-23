
const GEOCODING_API_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API_URL =
  "https://api.open-meteo.com/v1/forecast";


export async function getCityCoordinates(city) {
  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("GEOCODING_API_ERROR");
  }

  const data = await response.json();

  return data.results?.[0] || null;
}


export async function getWeatherData(latitude, longitude) {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("INVALID_COORDINATES");
  }

  const params = new URLSearchParams({
    latitude,
    longitude,

    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "wind_speed_10m"
    ].join(","),

    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max"
    ].join(","),

    forecast_days: "5",
    timezone: "auto"
  });

  const url = `${WEATHER_API_URL}?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("WEATHER_API_ERROR");
  }

  const data = await response.json();

  return data;
}
