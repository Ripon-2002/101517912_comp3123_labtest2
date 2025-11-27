export async function fetchCurrentWeather(city) {
  const apiKey = process.env.REACT_APP_OWM_API_KEY;
  const baseUrl = 'https://api.openweathermap.org/data/2.5';
  const url = `${baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Request failed: ${res.status}`);
  }
  return res.json();
}
