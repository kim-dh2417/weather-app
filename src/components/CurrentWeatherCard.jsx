function CurrentWeatherCard({ city, current }) {
  return (
    <section className="weather-card">
      <div className="weather-main">
        <p>{current.observedAt}</p>
        <h2>
          {city.name}, {city.country}
        </h2>
        <div className="weather-temp">{current.temperature}</div>
        <div>
          <div className="forecast-label">{current.summary}</div>
          <p>{current.feelsLike}</p>
        </div>
      </div>

      <div className="weather-meta">
        <div className="meta-chip">
          <div className="forecast-label">Humidity</div>
          <p>{current.humidity}</p>
        </div>
        <div className="meta-chip">
          <div className="forecast-label">Wind</div>
          <p>{current.windSpeed}</p>
        </div>
        <div className="meta-chip">
          <div className="forecast-label">Daylight</div>
          <p>{current.dayPhase}</p>
        </div>
        <div className="meta-chip">
          <div className="forecast-label">Coordinates</div>
          <p>{city.coordinates}</p>
        </div>
      </div>
    </section>
  )
}

export default CurrentWeatherCard
