import { WEATHER_API_BASE_URL } from '../utils/constants.js'

export async function getWeatherForecast(city, signal) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'weather_code',
      'wind_speed_10m',
      'is_day',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code'].join(','),
    daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'].join(','),
    timezone: 'auto',
    forecast_days: '5',
  })

  const response = await fetch(`${WEATHER_API_BASE_URL}?${params}`, { signal })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new Error(errorData?.reason || 'Unable to fetch weather forecast right now.')
  }

  return response.json()
}
