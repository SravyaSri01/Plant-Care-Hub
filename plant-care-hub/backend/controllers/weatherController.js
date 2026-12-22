const asyncHandler = require('express-async-handler');
const axios = require('axios');
const { getWeatherAdvice } = require('../utils/weatherAdvice');

// @desc  Get weather and plant care advice
// @route GET /api/weather?city=Hyderabad&lang=en
const getWeather = asyncHandler(async (req, res) => {
  const { city = 'Hyderabad', lang = 'en', lat, lon } = req.query;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  let weatherData;

  if (!apiKey || apiKey === 'your_openweather_api_key_here') {
    // Return mock data if API key not configured
    weatherData = getMockWeather(city);
  } else {
    try {
      const query = lat && lon ? `lat=${lat}&lon=${lon}` : `q=${encodeURIComponent(city)}`;
      const url = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${apiKey}&units=metric`;
      const response = await axios.get(url);
      weatherData = response.data;
    } catch (err) {
      // Fallback to mock on API error
      console.warn('OpenWeather API error, using mock data:', err.message);
      weatherData = getMockWeather(city);
    }
  }

  const advice = getWeatherAdvice(weatherData, lang);

  res.json({
    success: true,
    data: {
      city: weatherData.name,
      country: weatherData.sys?.country || 'IN',
      temperature: Math.round(weatherData.main.temp),
      humidity: weatherData.main.humidity,
      windSpeed: weatherData.wind?.speed || 0,
      weatherMain: weatherData.weather[0].main,
      weatherDescription: weatherData.weather[0].description,
      icon: `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`,
      advice,
      isMock: !apiKey || apiKey === 'your_openweather_api_key_here',
    },
  });
});

// Mock weather data for demo
const getMockWeather = (city) => ({
  name: city,
  sys: { country: 'IN' },
  main: { temp: 28, humidity: 65 },
  wind: { speed: 3.5 },
  weather: [{ main: 'Clouds', description: 'partly cloudy', icon: '02d' }],
});

module.exports = { getWeather };
