import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "42102da8167103351464adb0e72abfb7";

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );

      if (!response.ok) {
        setError("City not found.");
        setWeatherData(null);
      } else {
        const data = await response.json();
        setWeatherData(data);
      }
    } catch (err) {
      setError("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1 className="title">Weather App</h1>

      <SearchBar city={city} onCityChange={setCity} onSearch={fetchWeather} />

      {loading && <p className="msg">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <WeatherCard data={weatherData} />
    </div>
  );
}

export default App;
