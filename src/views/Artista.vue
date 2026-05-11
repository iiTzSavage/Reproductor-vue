<template>
  <div class="detalle">
    <button class="volver" @click="router.back()">← Volver</button>

    <div class="perfil" v-if="artista">
      <img :src="artista.picture_xl" :alt="artista.name" class="foto" />
      <div class="datos">
        <p class="tipo">ARTISTA</p>
        <h2>{{ artista.name }}</h2>
        <p class="fans">{{ fans }} fans</p>
        <button class="favorito-btn" @click="perfil.toggleArtistaFavorito(artista)">
          {{ perfil.esArtistaFavorito(artista.id) ? '❤️ En favoritos' : '🤍 Agregar a favoritos' }}
        </button>
      </div>
    </div>

    <h3>Canciones populares</h3>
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

const artista = ref(null)
const canciones = ref([])
const cargando = ref(true)

const fans = computed(() => {
  if (!artista.value) return ''
  return artista.value.nb_fan.toLocaleString()
})

onMounted(async () => {
  try {
    const [resArtista, resCanciones] = await Promise.all([
      fetch(`https://corsproxy.io/?https://api.deezer.com/artist/${route.params.id}`),
      fetch(`https://corsproxy.io/?https://api.deezer.com/artist/${route.params.id}/top?limit=10`)
    ])
    artista.value = await resArtista.json()
    const data = await resCanciones.json()
    canciones.value = data.data || []
  } catch {
    console.error('Error cargando artista')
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

.foto {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.tipo {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  color: #aaa;
  margin-bottom: 0.5rem;
}

.datos h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.fans {
  color: #aaa;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.favorito-btn {
  background: transparent;
  border: 1px solid #555;
  color: #fff;
  padding: 0.5rem 1.2rem;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s;
}

.favorito-btn:hover {
  border-color: #fff;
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

/* Móvil */
@media (max-width: 480px) {
  .perfil {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.5rem 1rem;
    gap: 1rem;
  }

  .foto {
    width: 120px;
    height: 120px;
  }

  .datos h2 {
    font-size: 1.8rem;
  }
}
</style>