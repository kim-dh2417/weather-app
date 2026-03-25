function HourlyForecastList({ items }) {
  return (
    <section className="forecast-card">
      <div>
        <p>Hourly forecast</p>
        <h2>Next hours</h2>
      </div>
      <ul>
        {items.map((item) => (
          <li className="forecast-row" key={item.time}>
            <div className="forecast-label">{item.timeLabel}</div>
            <div>
              <div className="forecast-label">{item.summary}</div>
              <div className="forecast-subtle">{item.dateLabel}</div>
            </div>
            <div className="forecast-label">{item.temperature}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default HourlyForecastList
