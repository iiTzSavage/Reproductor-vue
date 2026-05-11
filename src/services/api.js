export const API_BASE_URL = 'https://corsproxy.io/?https://api.deezer.com'

export async function fetchFromAPI(endpoint) {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`)
    if (!res.ok) throw new Error(`API Error: ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Fetch error:', error)
    throw error
  }
}

export async function getTopCanciones(limit = 20) {
  const data = await fetchFromAPI(`/chart/0/tracks?limit=${limit}`)
  return data.data || []
}

export async function getTopAlbumes(limit = 10) {
  const data = await fetchFromAPI(`/chart/0/albums?limit=${limit}`)
  return data.data || []
}

export async function buscar(query, limit = 20) {
  const data = await fetchFromAPI(`/search?q=${encodeURIComponent(query)}&limit=${limit}`)
  return data.data || []
}

export async function getArtista(id) {
  return await fetchFromAPI(`/artist/${id}`)
}

export async function getArtistaTopTracks(id, limit = 10) {
  const data = await fetchFromAPI(`/artist/${id}/top?limit=${limit}`)
  return data.data || []
}

export async function getAlbum(id) {
  return await fetchFromAPI(`/album/${id}`)
}
