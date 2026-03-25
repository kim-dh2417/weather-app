import { WEATHER_CODE_MAP } from './constants.js'
import { groupForecastByDay } from './groupForecastByDay.js'

const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

const dayFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

const shortTimeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
})

const getSummary = (weatherCode) => WEATHER_CODE_MAP[weatherCode] ?? 'Weather update'

const formatTemperature = (value) => `${numberFormatter.format(value)}°C`

export function formatCurrentWeather(current) {
  return {
    temperature: formatTemperature(current.temperature_2m),
    summary: getSummary(current.weather_code),
    feelsLike: `Feels like ${formatTemperature(current.apparent_temperature)}`,
    humidity: `${numberFormatter.format(current.relative_humidity_2m)}%`,
    windSpeed: `${numberFormatter.format(current.wind_speed_10m)} km/h`,
    dayPhase: current.is_day ? 'Daytime' : 'Nighttime',
    observedAt: `Updated ${dateTimeFormatter.format(new Date(current.time))}`,
  }
}

export function formatHourlyForecast(hourly) {
  const now = Date.now()

  return hourly.time
    .map((time, index) => ({
      time,
      temperature: hourly.temperature_2m[index],
      weatherCode: hourly.weather_code[index],
    }))
    .filter((item) => new Date(item.time).getTime() >= now)
    .slice(0, 8)
    .map((item) => ({
      time: item.time,
      timeLabel: shortTimeFormatter.format(new Date(item.time)),
      dateLabel: dayFormatter.format(new Date(item.time)),
      temperature: formatTemperature(item.temperature),
      summary: getSummary(item.weatherCode),
    }))
}

export function formatDailyForecast(daily) {
  return groupForecastByDay(daily).map((item) => ({
    date: item.date,
    dayLabel: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(new Date(item.date)),
    dateLabel: dayFormatter.format(new Date(item.date)),
    temperatureRange: `${formatTemperature(item.min)} / ${formatTemperature(item.max)}`,
    summary: getSummary(item.weatherCode),
  }))
}
