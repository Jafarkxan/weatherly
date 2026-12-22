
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

export function getWeatherIcon(code) {
  const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    56: "🌧️",
    57: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    66: "🌧️",
    67: "🌧️",
    71: "🌨️",
    73: "🌨️",
    75: "❄️",
    77: "❄️",
    80: "🌦️",
    81: "🌧️",
    82: "⛈️",
    85: "🌨️",
    86: "❄️",
    95: "⛈️",
    96: "⛈️",
    99: "⛈️"
  };

  return weatherIcons[code] || "🌡️";
}

export function convertTemperature(celsius, unit) {
  if (unit === "F") {
    return Math.round((celsius * 9) / 5 + 32);
  }

  return Math.round(celsius);
}

export function renderForecast(dailyData, container,unit = "C") {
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

    // Weather icon
    const icon = document.createElement("div");
    icon.classList.add("forecast-icon");
    icon.textContent = getWeatherIcon(
      dailyData.weather_code[index]
    );

    // Weather description
    const description = document.createElement("p");
    description.textContent = getWeatherDescription(
      dailyData.weather_code[index]
    );

    // Temperature
    const temperature = document.createElement("p");
    temperature.classList.add("forecast-temperature");

    temperature.textContent =
      `${Math.round(dailyData.temperature_2m_max[index])}° / ` +
      `${Math.round(dailyData.temperature_2m_min[index])}°`;

    const maxTemperature = convertTemperature(
        dailyData.temperature_2m_max[index],
        unit
        );

        const minTemperature = convertTemperature(
        dailyData.temperature_2m_min[index],
        unit
        );

temperature.textContent =
  `${maxTemperature}° / ${minTemperature}°${unit}`;
    // Precipitation probability
    const precipitation = document.createElement("p");
    precipitation.textContent =
      `Rain: ${dailyData.precipitation_probability_max[index]}%`;

    card.append(
      day,
      icon,
      description,
      temperature,
      precipitation
    );

    container.append(card);
  });
}
