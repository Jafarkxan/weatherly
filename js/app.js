
import {
  getCityCoordinates,
  getWeatherData
} from "./api.js";

import {
  getWeatherDescription,
  renderForecast,
  convertTemperature
} from "./ui.js";

const cityInput = document.querySelector("#city-input");
const searchForm = document.querySelector("#search-form");
const searchMessage = document.querySelector("#search-message");
const weatherSection = document.querySelector("#weather-section");
const cityNameElement = document.querySelector("#city-name");
const temperatureElement = document.querySelector("#temperature");
const feelsLikeElement = document.querySelector("#feels-like");
const humidityElement = document.querySelector("#humidity");
const windSpeedElement = document.querySelector("#wind-speed");
const weatherDescriptionElement =
  document.querySelector("#weather-description");
const loadingMessage = document.querySelector("#loading-message");

const forecastSection = document.querySelector("#forecast-section");
const forecastContainer = document.querySelector("#forecast-container");

const searchButton = searchForm.querySelector("button");
const celsiusButton = document.querySelector("#celsius-btn");
const fahrenheitButton = document.querySelector("#fahrenheit-btn");

let currentWeatherData = null;
let currentDailyData = null;

let currentUnit = localStorage.getItem("temperatureUnit") || "C";
celsiusButton.addEventListener("click", function () {
  currentUnit = "C";
  localStorage.setItem("temperatureUnit", currentUnit);

  renderWeather();
});

fahrenheitButton.addEventListener("click", function () {
  currentUnit = "F";
  localStorage.setItem("temperatureUnit", currentUnit);

  renderWeather();
});

function updateTemperatureButtons() {
  celsiusButton.classList.toggle("active", currentUnit === "C");
  fahrenheitButton.classList.toggle("active", currentUnit === "F");
}

function renderWeather() {
  if (!currentWeatherData || !currentDailyData) {
    return;
  }
  updateTemperatureButtons();
  const current = currentWeatherData.current;

  temperatureElement.textContent =
    `${convertTemperature(current.temperature_2m, currentUnit)}°${currentUnit}`;

  feelsLikeElement.textContent =
    `${convertTemperature(current.apparent_temperature, currentUnit)}°${currentUnit}`;

  renderForecast(currentDailyData, forecastContainer, currentUnit);
}
celsiusButton.addEventListener("click", function () {
  currentUnit = "C";

  celsiusButton.classList.add("active");
  fahrenheitButton.classList.remove("active");

  renderWeather();
});

fahrenheitButton.addEventListener("click", function () {
  currentUnit = "F";

  fahrenheitButton.classList.add("active");
  celsiusButton.classList.remove("active");

  renderWeather();
});

searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") {
    searchMessage.textContent = "Enter a city name.";
    return;
  }

  searchMessage.textContent = "";
  loadingMessage.hidden = false;
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";

  try {
    const cityData = await getCityCoordinates(city);
    

    if (!cityData) {
      searchMessage.textContent = "City not found.";
      weatherSection.hidden = true;
      forecastSection.hidden = true;
      return;
    }

    const weatherData = await getWeatherData(
      cityData.latitude,
      cityData.longitude
    );

    currentWeatherData = weatherData;
    currentDailyData = weatherData.daily;
    localStorage.setItem("lastCity", cityData.name);

    const current = weatherData.current;

    weatherDescriptionElement.textContent =
      getWeatherDescription(current.weather_code);

    cityNameElement.textContent =
      `${cityData.name}, ${cityData.country}`;

    humidityElement.textContent =
      `${current.relative_humidity_2m}%`;

    windSpeedElement.textContent =
      `${current.wind_speed_10m} km/h`;

    renderWeather();

    weatherSection.hidden = false;
    forecastSection.hidden = false;

  } catch (error) {
  console.error("Error:", error);

  if (error.message === "GEOCODING_API_ERROR") {
    searchMessage.textContent =
      "City search service is unavailable. Try again later.";
  } else if (error.message === "WEATHER_API_ERROR") {
    searchMessage.textContent =
      "Weather service is unavailable. Try again later.";
  } else if (error instanceof TypeError) {
    searchMessage.textContent =
      "Network error. Check your internet connection.";
  } else {
    searchMessage.textContent =
      "Something went wrong. Please try again.";
  }

  weatherSection.hidden = true;
  forecastSection.hidden = true;
} finally {
    loadingMessage.hidden = true;
    searchButton.disabled = false;
    searchButton.textContent = "Search";
  }
});

const savedCity = localStorage.getItem("lastCity");

if (savedCity) {
  cityInput.value = savedCity;
  searchForm.requestSubmit();
}
