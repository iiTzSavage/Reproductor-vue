<template>
  <div class="inicio fade-up">

    <!-- Saludo -->
    <div class="saludo">
      <div class="saludo-texto">
        <p class="saludo-hora">{{ saludo }}</p>
        <h1>{{ nombreMostrado }}</h1>
      </div>
    </div>

    <!-- Top canciones -->
    <section class="seccion">
      <div class="seccion-header">
        <div class="seccion-title">
          <svg class="seccion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #a855f7;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <h2>Top del momento</h2>
        </div>
        <span class="seccion-sub">Top 20 global</span>
      </div>

      <!-- Skeleton -->
      <div v-if="cargando" class="lista-canciones">
        <div v-for="i in 8" :key="i" class="skeleton-row">
          <div class="sk sk-num"></div>
          <div class="sk sk-cover"></div>
          <div class="sk-info">
            <div class="sk sk-title"></div>
            <div class="sk sk-sub"></div>
          </div>
          <div class="sk sk-dur"></div>
        </div>
      </div>

      <!-- Lista -->
      <div class="lista-canciones" v-else>
        <TarjetaCancion
          v-for="(cancion, i) in canciones"
          :key="cancion.id"
          :cancion="cancion"
          :lista="canciones"
          :index="i"
        />
      </div>
    </section>

    <!-- Top Álbumes -->
    <section class="seccion">
      <div class="seccion-header">
        <div class="seccion-title">
          <svg class="seccion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #ec4899;"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
          <h2>Álbumes Destacados</h2>
        </div>
        <span class="seccion-sub">Top 10 global</span>
      </div>

      <!-- Skeleton Albumes -->
      <div v-if="cargandoAlbumes" class="grid-albumes skeleton-grid">
        <div v-for="i in 5" :key="i" class="album-sk">
          <div class="sk sk-cover-album"></div>
          <div class="sk sk-title" style="margin-top: 8px;"></div>
          <div class="sk sk-sub" style="margin-top: 4px;"></div>
        </div>
      </div>
      <!-- Lista Albumes -->
      <div class="grid-albumes" v-else>
        <TarjetaAlbum v-for="album in albumes" :key="album.id" :album="album" />
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/useAuth'
import { usePerfilStore } from '../stores/usePerfil'
import { useToastStore } from '../stores/useToast'
import { getTopCanciones, getTopAlbumes } from '../services/api'
import TarjetaCancion from '../components/TarjetaCancion.vue'
import TarjetaAlbum from '../components/TarjetaAlbum.vue'

const auth = useAuthStore()
const perfil = usePerfilStore()
const toast = useToastStore()

const canciones = ref([])
const albumes = ref([])
const cargando = ref(true)
const cargandoAlbumes = ref(true)

const nombreMostrado = computed(() => auth.usuarioActual?.nombre || perfil.nombre || 'Oyente')

const saludo = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días,'
  if (h < 19) return 'Buenas tardes,'
  return 'Buenas noches,'
})

onMounted(async () => {
  try {
    const [resCanciones, resAlbumes] = await Promise.all([
      getTopCanciones(20),
      getTopAlbumes(10)
    ])
    canciones.value = resCanciones
    albumes.value = resAlbumes
  } catch (error) {
    console.error('Error cargando data:', error)
    toast.addToast('Error al cargar la información', 'error')
  } finally {
    cargando.value = false
    cargandoAlbumes.value = false
  }
})
</script>

<style scoped>
.inicio {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Saludo */
.saludo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.8rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(168,85,247,0.1) 0%, var(--surface) 60%);
}

.saludo-hora {
  font-size: 0.85rem;
  color: var(--text-3);
  margin-bottom: 0.3rem;
  font-weight: 500;
}

.saludo h1 {
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #fff 0%, #c084fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.saludo-icono {
  font-size: 2.5rem;
  filter: drop-shadow(0 0 16px rgba(168,85,247,0.5));
}

/* Sección */
.seccion {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
}

.seccion-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 1.5rem;
  border-bottom: 1px solid var(--border);
}

.seccion-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.seccion-icon { font-size: 1.2rem; }

.seccion-title h2 {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.seccion-sub {
  font-size: 0.78rem;
  color: var(--text-3);
  font-weight: 500;
}

/* Lista */
.lista-canciones {
  padding: 0.5rem 0.5rem;
}

/* Skeleton */
.skeleton-row {
  display: grid;
  grid-template-columns: 32px 44px 1fr 40px;
  align-items: center;
  gap: 0.9rem;
  padding: 0.8rem 0.8rem;
}

.sk {
  background: linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 50%, var(--surface-2) 75%);
  background-size: 400px 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 6px;
}

.sk-num { width: 20px; height: 14px; border-radius: 4px; }
.sk-cover { width: 44px; height: 44px; border-radius: 6px; }
.sk-info { display: flex; flex-direction: column; gap: 0.4rem; }
.sk-title { height: 13px; width: 70%; }
.sk-sub { height: 11px; width: 45%; }
.sk-dur { height: 11px; width: 30px; justify-self: end; }

/* Grid Álbumes */
.grid-albumes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1.2rem;
  padding: 1rem 1.5rem;
}

.album-sk {
  display: flex;
  flex-direction: column;
}

.sk-cover-album {
  width: 100%;
  aspect-ratio: 1/1;
  border-radius: 12px;
}

@media (max-width: 500px) {
  .saludo h1 { font-size: 1.2rem; }
  .saludo-icono { font-size: 2rem; }
  .grid-albumes { grid-template-columns: repeat(2, 1fr); gap: 1rem; padding: 1rem; }
}
</style>