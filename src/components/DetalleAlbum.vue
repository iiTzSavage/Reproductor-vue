<template>
  <div class="detalle">
    <button class="volver" @click="$emit('volver')">← Volver</button>

    <div class="perfil" v-if="album">
      <img :src="album.cover_xl" :alt="album.title" class="portada" />
      <div class="datos">
        <p class="tipo">ÁLBUM</p>
        <h2>{{ album.title }}</h2>
        <p class="artista" @click="$emit('verArtista', album.artist)">
          {{ album.artist.name }}
        </p>
        <p class="info">{{ año }} · {{ album.nb_tracks }} canciones</p>
      </div>
    </div>

    <h3>Canciones</h3>
    <p class="cargando" v-if="cargando">Cargando...</p>
    <div class="lista">
      <TarjetaCancion
        v-for="cancion in canciones"
        :key="cancion.id"
        :cancion="cancion"
        @verArtista="$emit('verArtista', $event)"
        @verAlbum="$emit('verAlbum', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import TarjetaCancion from './TarjetaCancion.vue'

const props = defineProps(['albumId'])
defineEmits(['volver', 'verArtista', 'verAlbum'])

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
      fetch(`https://corsproxy.io/?https://api.deezer.com/album/${props.albumId}`),
      fetch(`https://corsproxy.io/?https://api.deezer.com/album/${props.albumId}/tracks`)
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
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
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
  box-shadow: 0 8px 24px rgba(0,0,0,0.5);
}

.tipo {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: #aaa;
  margin-bottom: 0.5rem;
}

.datos h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.artista {
  color: #aaa;
  font-size: 0.95rem;
  cursor: pointer;
  transition: color 0.2s;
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

.cargando {
  color: #555;
  font-size: 0.9rem;
}
</style>