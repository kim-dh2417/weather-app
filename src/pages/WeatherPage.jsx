import CurrentWeatherCard from '../components/CurrentWeatherCard.jsx'
import DailyForecastList from '../components/DailyForecastList.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import HourlyForecastList from '../components/HourlyForecastList.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import SearchBar from '../components/SearchBar.jsx'
import useForecastData from '../hooks/useForecastData.js'
import useWeatherSearch from '../hooks/useWeatherSearch.js'

function WeatherPage() {
  const search = useWeatherSearch()
  const forecast = useForecastData(search.selectedCity)
  const isLoading = search.isSearching || forecast.isLoading

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p>City weather dashboard</p>
          <h1>Search a city and check the next 5 days.</h1>
        </div>
        {search.selectedCity && (
          <p>
            {search.selectedCity.name}, {search.selectedCity.country}
          </p>
        )}
      </header>

      <SearchBar
        onSubmit={search.handleSearch}
        query={search.query}
        setQuery={search.setQuery}
        suggestions={search.suggestions}
        onSelectSuggestion={search.selectCity}
        isLoading={isLoading}
      />

      {search.error && <ErrorMessage message={search.error} />}
      {forecast.error && <ErrorMessage message={forecast.error} />}
      {isLoading && <LoadingSpinner label="Fetching weather data..." />}

      {forecast.data && !isLoading && (
        <>
          <CurrentWeatherCard
            city={search.selectedCity}
            current={forecast.data.current}
          />
          <section className="forecast-grid">
            <HourlyForecastList items={forecast.data.hourly} />
            <DailyForecastList items={forecast.data.daily} />
          </section>
        </>
      )}
    </main>
  )
}

export default WeatherPage
