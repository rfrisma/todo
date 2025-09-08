function handleKeyPress(event) {
    if (event.key === "Enter") fetchWeather();
}

async function fetchWeather() {
    const city = document.getElementById('city').value.trim();
    if (!city) return alert("Please enter a city name.");

    const apiKey = "04da1fc566701286837d864813a966fd";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            showError("City not found. Please try again.");
            return;
        }

        updateWeatherUI(data);

    } catch (error) {
        console.error(error);
        showError("Unable to fetch weather. Check your connection.");
    }
}

function updateWeatherUI(data) {
    document.getElementById('location').innerText = data.name;
    document.getElementById('temperature').innerText = `Temperature: ${Math.round(data.main.temp)}°C`;
    document.getElementById('humidity').innerHTML = `Humidity: ${data.main.humidity}% <img src="images/humidity.png" alt="Humidity" width="20" style="vertical-align: middle;">`;
    document.getElementById('windSpeed').innerHTML = `Wind Speed: ${data.wind.speed} km/h <img src="images/wind.png" alt="Wind" width="20" style="vertical-align: middle;">`;

    const weatherMain = data.weather[0].main.toLowerCase();
    const iconPath = {
        clear: 'images/clear.png',
        clouds: 'images/cloud.png',
        drizzle: 'images/drizzle.png',
        rain: 'images/rain.png',
        snow: 'images/snow.png'
    }[weatherMain] || 'images/clear.png';

    const weatherIcon = document.getElementById('weatherIcon');
    const weatherMessage = document.getElementById('weatherMessage');

    weatherIcon.src = iconPath;
    weatherIcon.style.display = "block";
    weatherMessage.style.display = "none";
}

function showError(message) {
    const weatherInfo = document.getElementById('weatherInfo');
    weatherInfo.innerHTML = `<p style="color:red;">${message}</p>`;
}
