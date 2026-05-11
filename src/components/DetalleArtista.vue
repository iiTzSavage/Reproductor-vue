<template>
  <div class="detalle">
    <button class="volver" @click="$emit('volver')">← Volver</button>

    <div class="perfil" v-if="artista">
      <img :src="artista.picture_xl" :alt="artista.name" class="foto" />
      <div class="datos">
        <p class="tipo">ARTISTA</p>
        <h2>{{ artista.name }}</h2>
        <p class="fans">{{ fans }} fans</p>
      </div>
    </div>

    <h3>Canciones populares</h3>
    <p class="cargando" v-if="cargando">Cargando...</p>
    <div class="lista">
      <TarjetaCancion
        v-for="cancion in canciones"
        :key="cancion.id"
        :cancion="cancion"
        @verArtista="$emit('verArtista', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import TarjetaCancion from './TarjetaCancion.vue'

const props = defineProps(['artistaId'])
defineEmits(['volver', 'verArtista'])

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
      fetch(`https://corsproxy.io/?https://api.deezer.com/artist/${props.artistaId}`),
      fetch(`https://corsproxy.io/?https://api.deezer.com/artist/${props.artistaId}/top?limit=10`)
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

.foto {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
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