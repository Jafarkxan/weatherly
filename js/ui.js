
export function getWeatherDescription(code) {
  const weatherDescriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",

    45: "Fog",
    48: "Depositing rime fog",

    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Freezing drizzle",
    57: "Freezing drizzle",

    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Freezing rain",
    67: "Heavy freezing rain",

    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",

    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",

    85: "Slight snow showers",
    86: "Heavy snow showers",

    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };

  return weatherDescriptions[code] || "Unknown weather condition";
}

export function renderForecast(dailyData, container) {
  container.innerHTML = "";

  dailyData.time.forEach((date, index) => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");

    const day = document.createElement("h3");
    const formattedDate = new Date(`${date}T00:00:00`);

    day.textContent = new Intl.DateTimeFormat("en", {
      weekday: "short",
      day: "numeric",
      month: "short"
    }).format(formattedDate);

    const description = document.createElement("p");
    description.textContent = getWeatherDescription(
      dailyData.weather_code[index]
    );

    const temperature = document.createElement("p");
    temperature.textContent =
      `${Math.round(dailyData.temperature_2m_max[index])}° / ` +
      `${Math.round(dailyData.temperature_2m_min[index])}°`;

    const precipitation = document.createElement("p");
    precipitation.textContent =
      `Rain: ${dailyData.precipitation_probability_max[index]}%`;

    card.append(day, description, temperature, precipitation);
    container.append(card);
  });
}
