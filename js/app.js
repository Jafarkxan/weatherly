
import {getCityCoordinates, getWeatherData} from "./api.js";
import { getWeatherDescription } from "./ui.js";


const cityInput = document.querySelector("#city-input");
const searchForm = document.querySelector("#search-form");
const searchMessage = document.querySelector("#search-message");
const weatherSection = document.querySelector("#weather-section");
const cityNameElement = document.querySelector("#city-name");
const temperatureElement = document.querySelector("#temperature");
const feelsLikeElement = document.querySelector("#feels-like");
const humidityElement = document.querySelector("#humidity");
const windSpeedElement = document.querySelector("#wind-speed");
const weatherDescriptionElement = document.querySelector("#weather-description");


searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") {
    searchMessage.textContent = "Enter a city name.";
    return;
  }

  searchMessage.textContent = "";

  try {
    // 1. Get city coordinates
    const cityData = await getCityCoordinates(city);

    if (!cityData) {
      searchMessage.textContent = "City not found.";
      weatherSection.hidden = true;
      return;
    }

    // 2. Get weather data
    const weatherData = await getWeatherData(
      cityData.latitude,
      cityData.longitude
    );

    // 3. Get current weather
    const current = weatherData.current;
    weatherDescriptionElement.textContent =
        getWeatherDescription(current.weather_code);

    // 4. Display data in HTML
    cityNameElement.textContent =
      `${cityData.name}, ${cityData.country}`;

    temperatureElement.textContent =
      `${Math.round(current.temperature_2m)}°C`;

    feelsLikeElement.textContent =
      `${Math.round(current.apparent_temperature)}°C`;

    humidityElement.textContent =
      `${current.relative_humidity_2m}%`;

    windSpeedElement.textContent =
      `${current.wind_speed_10m} km/h`;

    weatherSection.hidden = false;

  } catch (error) {
    searchMessage.textContent =
      "Something went wrong. Please try again.";

    weatherSection.hidden = true;
    console.error("Error:", error);
  }
});

