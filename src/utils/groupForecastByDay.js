export function groupForecastByDay(daily) {
  return daily.time.map((date, index) => ({
    date,
    max: daily.temperature_2m_max[index],
    min: daily.temperature_2m_min[index],
    weatherCode: daily.weather_code[index],
  }))
}
