<template>
  <div>
    <h2 class="seccion">Resultados para "{{ query }}"</h2>
    <p class="mensaje" v-if="cargando">Cargando...</p>
    <p class="mensaje" v-else-if="error">😕 No se encontraron resultados.</p>
    <div class="lista">
      <TarjetaCancion
        v-for="cancion in canciones"
        :key="cancion.id"
        :cancion="cancion"
        :lista="canciones"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import TarjetaCancion from '../components/TarjetaCancion.vue'

const route = useRoute()
const query = ref(route.query.q || '')
const canciones = ref([])
const cargando = ref(false)
const error = ref(false)

async function buscar(valor) {
  if (!valor) return
  cargando.value = true
  error.value = false
  canciones.value = []
  try {
    const res = await fetch(
      `https://corsproxy.io/?https://api.deezer.com/search?q=${valor}`
    )
    const data = await res.json()
    canciones.value = data.data || []
    error.value = canciones.value.length === 0
  } catch {
    error.value = true
  } finally {
    cargando.value = false
  }
}

watch(() => route.query.q, (val) => {
  query.value = val || ''
  buscar(val)
}, { immediate: true })
</script>

<style scoped>
.seccion {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #aaa;
}

.mensaje {
  color: #555;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}
</style>