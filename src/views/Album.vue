<template>
  <div class="detalle">
    <button class="volver" @click="router.back()">← Volver</button>

    <div class="perfil" v-if="album">
      <img :src="album.cover_xl" :alt="album.title" class="portada" />
      <div class="datos">
        <p class="tipo">ÁLBUM</p>
        <div class="titulo-row">
          <h2>{{ album.title }}</h2>
          <button class="accion-btn fav-btn-album" @click="perfil.toggleAlbumFavorito(album)" title="Guardar en favoritos">
            {{ perfil.esAlbumFavorito(album.id) ? '❤️' : '🤍' }}
          </button>
        </div>
        <p class="artista" @click="router.push(`/artista/${album.artist.id}`)">
          {{ album.artist.name }}
        </p>
        <p class="info">{{ año }} · {{ album.nb_tracks }} canciones</p>
      </div>
    </div>

    <h3>Canciones</h3>
    <Skeleton v-if="cargando" :cantidad="10" />
    <div class="lista" v-else>
      <TarjetaCancion v-for="cancion in canciones" :key="cancion.id" :cancion="cancion" :lista="canciones" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePerfilStore } from '../stores/usePerfil'
import TarjetaCancion from '../components/TarjetaCancion.vue'
import Skeleton from '../components/Skeleton.vue'

const route = useRoute()
const router = useRouter()
const perfil = usePerfilStore()

const album = ref(null)
const canciones = ref([])
const cargando = ref(true)

const año = computed(() => {
  if (!album.value) return ''
  return album.value.release_date?.split('-')[0] || ''
})

onMounted(async () => {
  try {
    const [resAlbum, resCanciones] = await Promise.all([
      fetch(`https://corsproxy.io/?https://api.deezer.com/album/${route.params.id}`),
      fetch(`https://corsproxy.io/?https://api.deezer.com/album/${route.params.id}/tracks`)
    ])
    album.value = await resAlbum.json()
    const data = await resCanciones.json()
    canciones.value = data.data.map(c => ({
      ...c,
      album: album.value,
      artist: album.value.artist
    })) || []
  } catch {
    console.error('Error cargando álbum')
  } finally {
    cargando.value = false
  }
})
</script>

<style scoped>
.detalle {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.volver {
  background: none;
  border: none;
  color: #aaa;
  font-size: 0.9rem;
  cursor: pointer;
  margin-bottom: 2rem;
  padding: 0;
  transition: color 0.2s;
}

.volver:hover {
  color: #fff;
}

.perfil {
  display: flex;
  gap: 2rem;
  align-items: flex-end;
  margin-bottom: 3rem;
  background: linear-gradient(to bottom, #1a1a1a, transparent);
  padding: 2rem;
  border-radius: 8px;
}

.portada {
  width: 150px;
  height: 150px;
  border-radius: 4px;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  flex-shrink: 0;
}

.tipo {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: #aaa;
  margin-bottom: 0.5rem;
}

.titulo-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.titulo-row h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0;
}

.fav-btn-album {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}

.fav-btn-album:hover {
  transform: scale(1.1);
  background: rgba(255, 255, 255, 0.2);
}

.artista {
  color: #aaa;
  font-size: 0.95rem;
  cursor: pointer;
  transition: color 0.2s;
  margin-bottom: 0.5rem;
}

.artista:hover {
  color: #fff;
  text-decoration: underline;
}

.info {
  color: #555;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

h3 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

/* Móvil */
@media (max-width: 480px) {
  .perfil {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.5rem 1rem;
    gap: 1rem;
  }

  .portada {
    width: 150px;
    height: 150px;
  }

  .titulo-row {
    flex-direction: column;
    gap: 0.5rem;
  }

  .titulo-row h2 {
    font-size: 1.5rem;
  }
}
</style>