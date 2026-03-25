import { useEffect, useState } from 'react'
import { DEFAULT_CITY } from '../utils/constants.js'
import { searchCities } from '../services/locationApi.js'

function useWeatherSearch() {
  const [query, setQuery] = useState(DEFAULT_CITY)
  const [selectedCity, setSelectedCity] = useState(null)
  const [suggestions, setSuggestions] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    const loadDefaultCity = async () => {
      setIsSearching(true)

      try {
        const cities = await searchCities(DEFAULT_CITY)
        if (!ignore && cities[0]) {
          setSelectedCity(cities[0])
          setQuery(cities[0].name)
        }
      } catch (searchError) {
        if (!ignore) {
          setError(searchError.message)
        }
      } finally {
        if (!ignore) {
          setIsSearching(false)
        }
      }
    }

    loadDefaultCity()

    return () => {
      ignore = true
    }
  }, [])

  useEffect(() => {
    const trimmedQuery = query.trim()

    if (!trimmedQuery || trimmedQuery === selectedCity?.name) {
      setSuggestions([])
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setIsSearching(true)
      setError('')

      try {
        const cities = await searchCities(trimmedQuery, controller.signal)
        setSuggestions(cities)
      } catch (searchError) {
        if (searchError.name !== 'AbortError') {
          setError(searchError.message)
          setSuggestions([])
        }
      } finally {
        setIsSearching(false)
      }
    }, 250)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [query, selectedCity?.name])

  const selectCity = (city) => {
    setSelectedCity(city)
    setQuery(city.name)
    setSuggestions([])
    setError('')
  }

  const handleSearch = () => {
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setError('도시 이름을 입력해주세요. Please enter a city name.')
      return
    }

    if (suggestions[0]) {
      selectCity(suggestions[0])
    }
  }

  return {
    query,
    setQuery,
    selectedCity,
    suggestions,
    isSearching,
    error,
    handleSearch,
    selectCity,
  }
}

export default useWeatherSearch
