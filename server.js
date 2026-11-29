
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Weather Travel Backend is Running!");
});

app.get("/weather", async (req, res) => {
    try {
        const city = req.query.city;

        const apiKey = process.env.WEATHER_API_KEY;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: "Weather fetching failed"
        });
    }
});

const PORT = 5000;
app.get("/recommendation", (req, res) => {
    const temp = Number(req.query.temp);
    const rain = Number(req.query.rain);

    let recommendation;

    if (rain > 70) {
        recommendation = "Heavy rain expected. Avoid travelling.";
    } 
    else if (temp > 40) {
        recommendation = "Very hot weather. Avoid outdoor activities.";
    } 
    else {
        recommendation = "Weather looks suitable for travelling!";
    }

    res.json({ recommendation });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
