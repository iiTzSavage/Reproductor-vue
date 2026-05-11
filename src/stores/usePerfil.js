/**
 * DESCRIPCIÓN: Este archivo es un store global (Pinia) que guarda y sincroniza
 * las preferencias del usuario: su nombre visible, foto de perfil, y sus 
 * listas de canciones y artistas favoritos, guardándolo todo en localStorage.
 */
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { useAuthStore } from './useAuth'

export const usePerfilStore = defineStore('perfil', () => {
  const auth = useAuthStore()

  const nombre = ref('Usuario')
  const foto = ref('')
  const cancionesFavoritas = ref([])
  const artistasFavoritos = ref([])
  const albumesFavoritos = ref([])

  // Función para cargar los datos específicos del usuario que inició sesión
  function cargarDatosUsuario(usuarioId) {
    if (!usuarioId) {
      foto.value = ''
      cancionesFavoritas.value = []
      artistasFavoritos.value = []
      albumesFavoritos.value = []
      return
    }
    foto.value = localStorage.getItem(`perfil_foto_${usuarioId}`) || ''
    cancionesFavoritas.value = JSON.parse(localStorage.getItem(`perfil_canciones_${usuarioId}`) || '[]')
    artistasFavoritos.value = JSON.parse(localStorage.getItem(`perfil_artistas_${usuarioId}`) || '[]')
    albumesFavoritos.value = JSON.parse(localStorage.getItem(`perfil_albumes_${usuarioId}`) || '[]')
  }

  // Guardar datos en localStorage específicos del usuario actual
  watch(foto, val => {
    if (auth.usuarioActual?.id) localStorage.setItem(`perfil_foto_${auth.usuarioActual.id}`, val)
  })

  watch(cancionesFavoritas, val => {
    if (auth.usuarioActual?.id) localStorage.setItem(`perfil_canciones_${auth.usuarioActual.id}`, JSON.stringify(val))
  }, { deep: true })

  watch(artistasFavoritos, val => {
    if (auth.usuarioActual?.id) localStorage.setItem(`perfil_artistas_${auth.usuarioActual.id}`, JSON.stringify(val))
  }, { deep: true })

  watch(albumesFavoritos, val => {
    if (auth.usuarioActual?.id) localStorage.setItem(`perfil_albumes_${auth.usuarioActual.id}`, JSON.stringify(val))
  }, { deep: true })

  // Cuando cambia el usuario logueado, sincronizamos nombre y cargamos sus datos
  watch(() => auth.usuarioActual, (usuario) => {
    if (usuario) {
      nombre.value = usuario.nombre
      cargarDatosUsuario(usuario.id)
    } else {
      nombre.value = 'Usuario'
      cargarDatosUsuario(null)
    }
  }, { immediate: true })

  function toggleCancionFavorita(cancion) {
    const idx = cancionesFavoritas.value.findIndex(c => c.id === cancion.id)
    if (idx === -1) {
      cancionesFavoritas.value.push(cancion)
    } else {
      cancionesFavoritas.value.splice(idx, 1)
    }
  }

  function toggleArtistaFavorito(artista) {
    const idx = artistasFavoritos.value.findIndex(a => a.id === artista.id)
    if (idx === -1) {
      artistasFavoritos.value.push(artista)
    } else {
      artistasFavoritos.value.splice(idx, 1)
    }
  }

  function esCancionFavorita(id) {
    return cancionesFavoritas.value.some(c => c.id === id)
  }

  function esArtistaFavorito(id) {
    return artistasFavoritos.value.some(a => a.id === id)
  }

  function toggleAlbumFavorito(album) {
    const idx = albumesFavoritos.value.findIndex(a => a.id === album.id)
    if (idx === -1) {
      albumesFavoritos.value.push(album)
    } else {
      albumesFavoritos.value.splice(idx, 1)
    }
  }

  function esAlbumFavorito(id) {
    return albumesFavoritos.value.some(a => a.id === id)
  }

  return {
    nombre,
    foto,
    cancionesFavoritas,
    artistasFavoritos,
    albumesFavoritos,
    toggleCancionFavorita,
    toggleArtistaFavorito,
    toggleAlbumFavorito,
    esCancionFavorita,
    esArtistaFavorito,
    esAlbumFavorito
  }
})