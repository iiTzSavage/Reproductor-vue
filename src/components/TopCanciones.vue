<template>
  <div class="top">
    <h2>🔥 Top canciones del momento</h2>
    <Skeleton v-if="cargando" :cantidad="10" />
    <div class="lista" v-else>
      <TarjetaCancion
        v-for="cancion in canciones"
        :key="cancion.id"
        :cancion="cancion"
        :lista="canciones"
        @verArtista="$emit('verArtista', $event)"
        @verAlbum="$emit('verAlbum', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import TarjetaCancion from './TarjetaCancion.vue'
import Skeleton from './Skeleton.vue'

defineEmits(['verArtista', 'verAlbum'])

const canciones = ref([])
const cargando = ref(true)

onMounted(async () => {
  try {
    const res = await fetch(
      'https://corsproxy.io/?https://api.deezer.com/chart/0/tracks?limit=20'
    )
    const data = await res.json()
    canciones.value = data.data || []
  } catch {
    console.error('Error cargando top canciones')
  } finally {
    cargando.value = false
  }
})
</script>

<style scoped>
.top {
  margin-bottom: 2rem;
}

h2 {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1.2rem;
  letter-spacing: 0.05em;
}
</style>