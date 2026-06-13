const apiKey = "83896e13bd700b4359a9f0f35107323a";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherCard = document.getElementById("weatherCard");
  const errorMsg = document.getElementById("errorMsg");

  weatherCard.style.display = "none";
  errorMsg.textContent = "";

  if (!city) {
    errorMsg.textContent = "Please enter a city name!";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      errorMsg.textContent = "City not found! Try again.";
      return;
    }

    document.getElementById("cityName").textContent = `📍 ${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = `🌡️ Temperature: ${data.main.temp}°C`;
    document.getElementById("description").textContent = `☁️ ${data.weather[0].description}`;
    document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent = `💨 Wind: ${data.wind.speed} m/s`;

    weatherCard.style.display = "block";

  } catch (error) {
    errorMsg.textContent = "Something went wrong. Try again!";
  }
}

document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") getWeather();
});