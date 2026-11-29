async function analyzeWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "Please enter a destination!";
        return;
    }

    result.innerHTML = "Fetching weather data...";

    try {
        const response = await fetch(
            `http://localhost:5000/weather?city=${encodeURIComponent(city)}`
        );

        const data = await response.json();

        if (!response.ok) {
            result.innerHTML = data.message || "Unable to fetch weather.";
            return;
        }

        result.innerHTML = `
            <h2>Weather in ${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p id="recommendation">Checking travel conditions...</p>
        `;

        const condition = data.weather[0].main;

        const recommendationResponse = await fetch(
            `http://localhost:5000/recommendation?temp=${encodeURIComponent(data.main.temp)}&condition=${encodeURIComponent(condition)}`
        );

        const recommendationData = await recommendationResponse.json();

        document.getElementById("recommendation").textContent =
            "Travel advice: " + recommendationData.recommendation;
            let alertMessage = "";

if (condition.toLowerCase().includes("rain")) {
    alertMessage = "Rain expected! Carry an umbrella.";
} else if (condition.toLowerCase().includes("thunderstorm")) {
    alertMessage = "Thunderstorm alert! Avoid outdoor travel.";
} else if (data.main.temp >= 40) {
    alertMessage = "High temperature! Avoid outdoor activities.";
} else {
    alertMessage = "No major weather alerts.";
}

result.innerHTML += `<p>Weather Alert: ${alertMessage}</p>`;

    } catch (error) {
        result.innerHTML = "Unable to connect to backend!";
    }
}