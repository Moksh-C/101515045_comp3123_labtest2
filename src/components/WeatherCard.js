import React from "react";

function WeatherCard({ data }) {
  if (!data) return null;

  const { name, sys, main, weather, wind } = data;

  const tempC = (main.temp - 273.15).toFixed(1);
  const minC = (main.temp_min - 273.15).toFixed(1);
  const maxC = (main.temp_max - 273.15).toFixed(1);

  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-wrapper">
      {/* LEFT BOX */}
      <div className="left-box city-bg">
        <h2>{name}</h2>
        <p className="country">{sys.country}</p>

        <h1 className="big-temp">{tempC}°C</h1>
        <p className="desc">{weather[0].description}</p>

        {/* Weather Icon */}
        <img className="weather-icon" src={iconUrl} alt="Weather Icon" />
      </div>

      {/* RIGHT BOX */}
      <div className="right-box">
        <h3>Details</h3>

        <div className="detail-row">
          <span>Humidity</span>
          <span>{main.humidity}%</span>
        </div>
        <div className="detail-row">
          <span>Pressure</span>
          <span>{main.pressure} hPa</span>
        </div>
        <div className="detail-row">
          <span>Wind</span>
          <span>{wind.speed} m/s</span>
        </div>
        <div className="detail-row">
          <span>Min Temp</span>
          <span>{minC}°C</span>
        </div>
        <div className="detail-row">
          <span>Max Temp</span>
          <span>{maxC}°C</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
