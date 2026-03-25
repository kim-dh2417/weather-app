import { useEffect, useState } from 'react'
import { getWeatherForecast } from '../services/weatherApi.js'
import {
  formatCurrentWeather,
  formatHourlyForecast,
  formatDailyForecast,
} from '../utils/formatWeather.js'

function useForecastData(city) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!city) {
      return
    }

    const controller = new AbortController()

    const loadForecast = async () => {
      setIsLoading(true)
      setError('')

      try {
        const forecast = await getWeatherForecast(city, controller.signal)
        setData({
          current: formatCurrentWeather(forecast.current),
          hourly: formatHourlyForecast(forecast.hourly),
          daily: formatDailyForecast(forecast.daily),
        })
      } catch (forecastError) {
        if (forecastError.name !== 'AbortError') {
          setError(forecastError.message)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadForecast()

    return () => controller.abort()
  }, [city])

  return { data, isLoading, error }
}

export default useForecastData
