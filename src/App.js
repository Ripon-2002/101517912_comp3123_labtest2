import React, { useEffect, useState } from 'react';
import { fetchCurrentWeather } from './services/weatherApi';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import './styles/theme.css';

function App() {
  const defaultCity = process.env.REACT_APP_DEFAULT_CITY || 'Toronto';
  const [city, setCity] = useState(defaultCity);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function loadWeather() {
      setStatus('loading');
      setError('');
      try {
        const result = await fetchCurrentWeather(city);
        if (!cancelled) {
          setData(result);
          setStatus('success');
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setError(err.message);
          setData(null);
        }
      }
    }
    loadWeather();
    return () => { cancelled = true; };
  }, [city]);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={setCity} defaultCity={defaultCity} />
      {status === 'loading' && <p>Loading...</p>}
      {status === 'error' && <p style={{ color: 'red' }}>Error: {error}</p>}
      {status === 'success' && <WeatherCard data={data} />}
    </div>
  );
}

export default App;
