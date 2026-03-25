import { GEO_API_BASE_URL } from '../utils/constants.js'

export async function searchCities(query, signal) {
  const params = new URLSearchParams({
    q: query,
    format: 'jsonv2',
    limit: '5',
  })

  const response = await fetch(`${GEO_API_BASE_URL}?${params}`, {
    headers: { 'Accept-Language': 'ko,en' },
    signal,
  })

  if (!response.ok) {
    throw new Error('Unable to search for that city right now.')
  }

  const data = await response.json()

  return data
    .filter((item) => item.name && item.lat && item.lon)
    .map((item) => {
      const parts = item.display_name.split(',').map((part) => part.trim())
      const country = parts.at(-1) ?? ''

      return {
        id: String(item.place_id),
        name: item.name,
        country,
        latitude: item.lat,
        longitude: item.lon,
        coordinates: `${Number(item.lat).toFixed(2)}, ${Number(item.lon).toFixed(2)}`,
        label: `${item.name}, ${country}`,
      }
    })
}
