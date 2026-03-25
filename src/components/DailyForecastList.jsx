function DailyForecastList({ items }) {
  return (
    <section className="forecast-card">
      <div>
        <p>5-day forecast</p>
        <h2>Daily outlook</h2>
      </div>
      <ul>
        {items.map((item) => (
          <li className="forecast-row" key={item.date}>
            <div className="forecast-label">{item.dayLabel}</div>
            <div>
              <div className="forecast-label">{item.summary}</div>
              <div className="forecast-subtle">{item.dateLabel}</div>
            </div>
            <div className="forecast-label">{item.temperatureRange}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DailyForecastList
