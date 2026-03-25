function SearchBar({
  onSubmit,
  query,
  setQuery,
  suggestions,
  onSelectSuggestion,
  isLoading,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-wrap">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="도시 검색: 서울, 부산, Seoul, Tokyo"
          aria-label="Search city"
        />
        {suggestions.length > 0 && (
          <ul className="suggestion-list">
            {suggestions.map((city) => (
              <li key={city.id}>
                <button
                  type="button"
                  className="suggestion-item"
                  onClick={() => onSelectSuggestion(city)}
                >
                  <span className="forecast-label">{city.name}</span>
                  <span className="forecast-subtle">{city.country}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Search'}
      </button>
    </form>
  )
}

export default SearchBar
