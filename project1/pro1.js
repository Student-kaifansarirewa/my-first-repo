const apiKey = "abc123xyz456"; 
const url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(url + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    const data = await response.json();

    // Update UI
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Weather icon set
    const weatherMain = data.weather[0].main;
    if (weatherMain === "Clouds") {
      weatherIcon.src = "pro2.jpeg";
    } else if (weatherMain === "Clear") {
      weatherIcon.src = "pro1.png";
    } else if (weatherMain === "Rain") {
      weatherIcon.src = "pro3.jpeg";
    } else if (weatherMain === "Drizzle") {
      weatherIcon.src = "pro4.jpeg";
    } else if (weatherMain === "Mist") {
      weatherIcon.src = "pro5.jpeg";
    } else {
      weatherIcon.src = "default.png"; // fallback image if none matched
    }

    // Show weather block, hide error
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city !== "") {
    checkWeather(city);
  }
});
