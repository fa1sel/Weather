const API_KEY = "88ebf0769d845b2b303f871e4a106af4"; // Replace with your Weatherstack API key
let chart;
let isChartVisible = true;

async function fetchWeather() {
  const city = document.getElementById("cityInput").value;
  const unit = document.getElementById("unitSelect").value;

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  // Weatherstack uses units: m (Metric), f (Fahrenheit), s (Scientific)
  const units = unit === "metric" ? "m" : "f";

  const url = `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${city}&units=${units}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      alert(data.error.info);
      return;
    }

    displayWeather(data, unit);
    buildChart(data);
  } catch (error) {
    alert("Error fetching weather data");
  }
}

function displayWeather(data, unit) {
  const tempUnit = unit === "metric" ? "°C" : "°F";

  document.getElementById("weatherInfo").innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <p>🌡 Temperature: ${data.current.temperature} ${tempUnit}</p>
    <p>🤒 Feels Like: ${data.current.feelslike} ${tempUnit}</p>
    <p>💧 Humidity: ${data.current.humidity}%</p>
    <p>🌬 Wind Speed: ${data.current.wind_speed} km/h</p>
    <p>☁ Weather: ${data.current.weather_descriptions[0]}</p>
  `;
}

function buildChart(data) {
  const ctx = document.getElementById("tempChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Temperature", "Feels Like"],
      datasets: [{
        label: "Weather Overview",
        data: [
          data.current.temperature,
          data.current.feelslike
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

function toggleView() {
  const canvas = document.getElementById("tempChart");
  const info = document.getElementById("weatherInfo");

  isChartVisible = !isChartVisible;
  canvas.style.display = isChartVisible ? "block" : "none";
  info.style.display = isChartVisible ? "none" : "block";
}
