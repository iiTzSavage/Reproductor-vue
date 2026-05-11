<template>
  <div class="perfil-page fade-up">

    <!-- Banner / cover -->
    <div class="cover" :style="coverStyle">
      <div class="cover-overlay"></div>
    </div>

    <!-- Header del perfil estilo IG -->
    <div class="perfil-header">
      <!-- Avatar -->
      <div class="avatar-wrap" @click="editarFoto">
        <img v-if="perfil.foto" :src="perfil.foto" class="avatar-img" />
        <div v-else class="avatar-ph">{{ inicial }}</div>
        <div class="avatar-overlay">
          <span>Cambiar</span>
        </div>
        <div class="avatar-ring"></div>
      </div>

      <!-- Info principal -->
      <div class="perfil-info">
        <div class="nombre-row">
          <h1
            contenteditable
            @blur="actualizarNombre($event)"
            @keydown.enter.prevent="$event.target.blur()"
            ref="nombreRef"
            spellcheck="false"
          >{{ nombreMostrado }}</h1>
          <span class="badge">Oyente</span>
        </div>
        <p class="handle">@{{ handle }}</p>

        <!-- Stats estilo IG -->
        <div class="stats-row">
          <div class="stat">
            <span class="stat-num">{{ perfil.cancionesFavoritas.length }}</span>
            <span class="stat-label">canciones</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">{{ perfil.artistasFavoritos.length }}</span>
            <span class="stat-label">artistas</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">{{ totalMinutos }}</span>
            <span class="stat-label">min escuchados</span>
          </div>
        </div>

        <!-- Acciones -->
        <div class="acciones">
          <button class="btn-editar" @click="nombreRef?.focus()">Editar perfil</button>
          <button class="btn-logout" @click="cerrarSesion">Cerrar sesión</button>
        </div>
      </div>
    </div>

    <input ref="inputFoto" type="file" accept="image/*" style="display:none" @change="cargarFoto" />

    <!-- Tabs -->
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="tab-btn"
        :class="{ active: tabActiva === tab.id }"
        @click="tabActiva = tab.id"
      >
        {{ tab.label }}
        <span class="tab-count" v-if="tab.count > 0">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Contenido de tabs -->
    <div class="tab-content">

      <!-- CANCIONES FAVORITAS -->
      <div v-if="tabActiva === 'canciones'">
        <div v-if="perfil.cancionesFavoritas.length === 0" class="vacio">
          <div class="vacio-icon"></div>
          <p>Aún no tienes canciones favoritas</p>
          <span>Ve al inicio y presiona ❤️ en tus canciones favoritas</span>
        </div>
        <div class="canciones-grid" v-else>
          <TarjetaCancion
            v-for="cancion in perfil.cancionesFavoritas"
            :key="cancion.id"
            :cancion="cancion"
            :lista="perfil.cancionesFavoritas"
          />
        </div>
      </div>

      <!-- ÁLBUMES FAVORITOS -->
      <div v-if="tabActiva === 'albumes'">
        <div v-if="perfil.albumesFavoritos.length === 0" class="vacio">
          <div class="vacio-icon"></div>
          <p>Aún no has guardado álbumes</p>
          <span>Visita el inicio o un artista y guarda un álbum</span>
        </div>
        <div class="grid-albumes" v-else>
          <TarjetaAlbum
            v-for="album in perfil.albumesFavoritos"
            :key="album.id"
            :album="album"
          />
        </div>
      </div>

      <!-- ARTISTAS FAVORITOS -->
      <div v-if="tabActiva === 'artistas'">
        <div v-if="perfil.artistasFavoritos.length === 0" class="vacio">
          <div class="vacio-icon"></div>
          <p>Aún no sigues artistas</p>
          <span>Visita la página de un artista y guárdalo</span>
        </div>
        <div class="artistas-grid" v-else>
          <div
            v-for="artista in perfil.artistasFavoritos"
            :key="artista.id"
            class="artista-card"
            @click="router.push(`/artista/${artista.id}`)"
          >
            <div class="artista-img-wrap">
              <img :src="artista.picture_medium" :alt="artista.name" />
              <button class="quitar-artista" @click.stop="perfil.toggleArtistaFavorito(artista)">✕</button>
            </div>
            <p class="artista-nombre">{{ artista.name }}</p>
            <p class="artista-fans">{{ formatFans(artista.nb_fan) }} fans</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
/**
 * DESCRIPCIÓN: Esta vista muestra el perfil del usuario activo. 
 * Permite cambiar la foto de perfil, editar el nombre de usuario, cerrar la sesión, 
 * y ver las listas de canciones y artistas que el usuario ha marcado como favoritos.
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePerfilStore } from '../stores/usePerfil'
import { useAuthStore } from '../stores/useAuth'
import TarjetaCancion from '../components/TarjetaCancion.vue'
import TarjetaAlbum from '../components/TarjetaAlbum.vue'

const router = useRouter()
const perfil = usePerfilStore()
const auth = useAuthStore()

const inputFoto = ref(null)
const nombreRef = ref(null)
const tabActiva = ref('canciones')

const nombreMostrado = computed(() => auth.usuarioActual?.nombre || perfil.nombre || 'Usuario')
const inicial = computed(() => (nombreMostrado.value?.[0] || 'U').toUpperCase())
const handle = computed(() => nombreMostrado.value.toLowerCase().replace(/\s+/g, '_'))

const coverStyle = computed(() => {
  const cancion = perfil.cancionesFavoritas[0]
  if (cancion?.album?.cover_xl) {
    return { backgroundImage: `url(${cancion.album.cover_xl})` }
  }
  return {}
})

const totalMinutos = computed(() =>
  Math.round(perfil.cancionesFavoritas.reduce((acc, c) => acc + (c.duration || 0), 0) / 60)
)

const tabs = computed(() => [
  { id: 'canciones', label: 'Canciones', count: perfil.cancionesFavoritas.length },
  { id: 'albumes', label: 'Álbumes', count: perfil.albumesFavoritos.length },
  { id: 'artistas', label: 'Artistas', count: perfil.artistasFavoritos.length },
])

function actualizarNombre(e) {
  const nuevoNombre = e.target.innerText.trim()
  if (nuevoNombre && auth.usuarioActual) {
    auth.usuarioActual.nombre = nuevoNombre
    localStorage.setItem('auth_actual', JSON.stringify(auth.usuarioActual))
    perfil.nombre = nuevoNombre
  }
}

function editarFoto() {
  inputFoto.value.click()
}

function cargarFoto(e) {
  const archivo = e.target.files[0]
  if (!archivo) return
  
  const reader = new FileReader()
  reader.onload = () => { 
    perfil.foto = reader.result 
  }
  reader.readAsDataURL(archivo)
}

function cerrarSesion() {
  auth.logout()
  router.push('/login')
}

function formatFans(n) {
  if (!n) return '0'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
  return n.toString()
}
</script>

<style scoped>
.perfil-page {
  min-height: 100vh;
  padding-bottom: 2rem;
}

/* Cover */
.cover {
  height: 200px;
  background: linear-gradient(135deg, #1e0533 0%, #0a0a1a 40%, #001a33 100%);
  background-size: cover;
  background-position: center;
  border-radius: var(--radius);
  position: relative;
  margin-bottom: 0;
  overflow: hidden;
}
.cover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(10,10,15,0.95));
}

/* Header del perfil */
.perfil-header {
  display: flex;
  gap: 2rem;
  align-items: flex-end;
  margin-top: -60px;
  padding: 0 1rem 2rem;
  position: relative;
  z-index: 2;
}

/* Avatar */
.avatar-wrap {
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  width: 110px;
  height: 110px;
}

.avatar-ring {
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: linear-gradient(135deg, #a855f7, #3b82f6, #ec4899);
  z-index: 0;
}

.avatar-img, .avatar-ph {
  position: relative;
  z-index: 1;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-2);
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--accent);
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: rgba(0,0,0,0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  opacity: 0;
  transition: opacity 0.2s;
}
.avatar-wrap:hover .avatar-overlay { opacity: 1; }

/* Info */
.perfil-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-bottom: 0.5rem;
}

.nombre-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.nombre-row h1 {
  font-size: 1.8rem;
  font-weight: 800;
  outline: none;
  cursor: text;
  letter-spacing: -0.02em;
  color: var(--text);
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s;
  padding-bottom: 2px;
  max-width: 300px;
}
.nombre-row h1:focus {
  border-color: var(--accent);
}

.badge {
  background: rgba(168,85,247,0.15);
  border: 1px solid rgba(168,85,247,0.3);
  color: #c084fc;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.25rem 0.7rem;
  border-radius: 20px;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.handle {
  color: var(--text-3);
  font-size: 0.88rem;
  font-weight: 500;
}

/* Stats estilo IG */
.stats-row {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-top: 0.3rem;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.stat-num {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: var(--border);
}

/* Botones */
.acciones {
  display: flex;
  gap: 0.7rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
}

.btn-editar {
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 8px;
  padding: 0.5rem 1.1rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'Inter', sans-serif;
}
.btn-editar:hover { background: var(--surface-3); border-color: rgba(255,255,255,0.15); }

.btn-logout {
  background: transparent;
  border: 1px solid rgba(239,68,68,0.3);
  color: #f87171;
  border-radius: 8px;
  padding: 0.5rem 1.1rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  font-family: 'Inter', sans-serif;
}
.btn-logout:hover { background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.5); }

/* Tabs */
.tabs {
  display: flex;
  gap: 0.3rem;
  padding: 0 1rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.5rem;
}

.tab-btn {
  background: none;
  border: none;
  color: var(--text-3);
  font-size: 0.88rem;
  font-weight: 600;
  padding: 0.8rem 1.2rem;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.03em;
  margin-bottom: -1px;
}
.tab-btn:hover { color: var(--text-2); }
.tab-btn.active {
  color: var(--text);
  border-bottom-color: var(--accent);
}

.tab-count {
  background: var(--surface-3);
  color: var(--text-2);
  font-size: 0.72rem;
  padding: 0.1rem 0.45rem;
  border-radius: 20px;
  font-weight: 700;
}
.tab-btn.active .tab-count {
  background: rgba(168,85,247,0.2);
  color: #c084fc;
}

/* Grid canciones */
.canciones-grid {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

/* Grid álbumes */
.grid-albumes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1.2rem;
}

/* Grid artistas */
.artistas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 1.2rem;
}

.artista-card {
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
}
.artista-card:hover { transform: translateY(-3px); }

.artista-img-wrap {
  position: relative;
  width: 100%;
  padding-bottom: 100%;
  margin-bottom: 0.6rem;
}

.artista-img-wrap img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--border);
  transition: border-color 0.2s;
}
.artista-card:hover .artista-img-wrap img { border-color: var(--accent); }

.quitar-artista {
  position: absolute;
  top: 4px; right: 4px;
  width: 22px; height: 22px;
  border-radius: 50%;
  background: rgba(239,68,68,0.85);
  border: none;
  color: #fff;
  font-size: 0.65rem;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: all 0.15s;
}
.artista-card:hover .quitar-artista { display: flex; }

.artista-nombre {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.artista-fans {
  font-size: 0.75rem;
  color: var(--text-3);
  margin-top: 0.15rem;
}

/* Vacío */
.vacio {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-3);
}
.vacio-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}
.vacio p {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-2);
  margin-bottom: 0.4rem;
}
.vacio span { font-size: 0.85rem; }

/* Responsive */
@media (max-width: 600px) {
  .cover { height: 140px; }
  .perfil-header {
    flex-direction: column;
    align-items: flex-start;
    margin-top: -40px;
    gap: 0.8rem;
  }
  .avatar-wrap, .avatar-img, .avatar-ph { width: 80px; height: 80px; font-size: 1.8rem; }
  .avatar-ring { inset: -3px; }
  .nombre-row h1 { font-size: 1.3rem; }
  .stats-row { gap: 0.8rem; }
  .artistas-grid { grid-template-columns: repeat(3, 1fr); gap: 0.8rem; }
}
</style>