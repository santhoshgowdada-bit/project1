const apiKey = "02a4f162ec1a86bcb1df65499a04d419"; // 🔹 Replace this with your real OpenWeatherMap API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const forecastContainer = document.getElementById("forecast");

// Map countries to their capitals
const countryToCapital = {
  India: "New Delhi",
  USA: "Washington",
  UK: "London",
  Canada: "Ottawa",
  Australia: "Canberra",
  Japan: "Tokyo",
  China: "Beijing",
  France: "Paris",
  Germany: "Berlin",
  Italy: "Rome",
  Brazil: "Brasilia",
  Russia: "Moscow"
};

// Fetch weather data
async function getWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found ❌");
    const data = await response.json();
    displayWeather(data);
    getForecast(city);
  } catch (error) {
    weatherInfo.innerHTML = `<p class="error">${error.message}</p>`;
    forecastContainer.innerHTML = "";
  }
}

// Display weather info
function displayWeather(data) {
  const { name, main, weather, wind } = data;
  weatherInfo.innerHTML = `
    <h2>${name}</h2>
    <p>${weather[0].main}</p>
    <p>🌡️ Temp: ${main.temp}°C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>💨 Wind: ${wind.speed} m/s</p>
  `;
}

// Fetch 5-day forecast
async function getForecast(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    displayForecast(data.list);
  } catch (err) {
    forecastContainer.innerHTML = `<p>Forecast not available</p>`;
  }
}

// Display forecast
function displayForecast(list) {
  forecastContainer.innerHTML = "<h3>5-Day Forecast</h3>";
  const daily = list.filter((_, i) => i % 8 === 0);
  daily.forEach(day => {
    const date = new Date(day.dt_txt).toDateString();
    forecastContainer.innerHTML += `
      <div class="forecast-day">
        <p>${date}</p>
        <p>🌡️ ${day.main.temp}°C</p>
        <p>${day.weather[0].main}</p>
      </div>
    `;
  });
}

// When search button clicked
searchBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();
  if (!city) return;

  // ✅ If country name is entered, use its capital city
  if (countryToCapital[city]) {
    city = countryToCapital[city];
  }

  getWeather(city);
});
