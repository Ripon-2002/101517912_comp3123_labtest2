import React from 'react';
import '../styles/weather.css';

export default function WeatherCard({ data }) {
  if (!data) return null;

  const { name, sys, weather = [], main, wind } = data;
  const icon = weather[0]?.icon;
  const desc = weather[0]?.description;
  const iconUrl = icon
    ? `http://openweathermap.org/img/wn/${icon}@2x.png`
    : null;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{name}{sys?.country ? `, ${sys.country}` : ''}</h2>
        {iconUrl && <img src={iconUrl} alt={desc || 'weather icon'} />}
      </div>
      <div className="weather-details">
        <p><strong>Condition:</strong> {desc || 'N/A'}</p>
        <p><strong>Temperature:</strong> {main?.temp} °C</p>
        <p><strong>Feels like:</strong> {main?.feels_like} °C</p>
        <p><strong>Humidity:</strong> {main?.humidity}%</p>
        <p><strong>Wind:</strong> {wind?.speed} m/s</p>
      </div>
    </div>
  );
}
