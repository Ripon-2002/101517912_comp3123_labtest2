# Weather App — COMP3123 Lab Test 2

This is a React-based weather application that fetches current weather data using the OpenWeatherMap API.

## Features
- Search weather by city name
- Displays temperature, condition, humidity, wind speed
- Shows weather icon
- Handles loading and error states
- Styled with custom CSS
## Sample API Response 

//The lab provided a sample OpenWeatherMap response for Toronto:

```json
{
  "weather": [{ "main": "Clear", "description": "clear sky", "icon": "01n" }],
  "main": { "temp": 279.11, "humidity": 65 },
  "wind": { "speed": 2.1 },
  "name": "Toronto",
  "cod": 200
}


## Technologies
- React JS
- OpenWeatherMap API
- CSS styling
- Environment variables via `.env`

## Setup Instructions
1. Clone the repo or download the ZIP.
2. Run `npm install`.
3. Create a `.env` file in the root with:


