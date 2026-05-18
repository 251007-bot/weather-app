let history = [];
let currentIndex = -1;

async function getWeather() {

  const city = document.getElementById("city").value;

  if (!city) return;

  const response = await fetch(
    `https://wttr.in/${city}?format=j1`
  );

  const data = await response.json();

  const weather = data.current_condition[0];

  history.push({
    city: city,
    weather: weather
  });

  currentIndex = history.length - 1;

  showWeather(city, weather);
}

function showWeather(city, weather) {

  const condition =
    weather.weatherDesc[0].value;

  let icon = "☀️";

  if (condition.includes("Cloud")) {
    icon = "☁️";
  }

  if (condition.includes("Rain")) {
    icon = "🌧️";
  }

  if (condition.includes("Snow")) {
    icon = "❄️";
  }

  document.getElementById("weatherResult").innerHTML = `

    <div class="weather-icon">
      ${icon}
    </div>

    <div class="temperature">
      ${weather.temp_C}°C
    </div>

    <div class="city-name">
      ${city}
    </div>

    <div class="weather-text">
      ${condition}
    </div>

    <div class="details">

      <p>Feels Like: ${weather.FeelsLikeC}°C</p>

      <p>Humidity: ${weather.humidity}%</p>

      <p>Wind: ${weather.windspeedKmph} km/h</p>

    </div>
  `;
}

function resetWeather() {

  if(currentIndex > 0) {

    currentIndex--;

    const previous =
      history[currentIndex];

    showWeather(
      previous.city,
      previous.weather
    );
  }
}

function handleEnter(event) {

  if(event.key === "Enter") {
    getWeather();
  }

}