<!--
 App.vue: es el componente raíz, el que envuelve todo. 
 El header, el reproductor y el <RouterView> donde se renderizan 
 las vistas viven aquí.-->

<template>
  <div class="app" :class="{ 'con-reproductor': cancionActual && !esRutaAuth }">

    <template v-if="!esRutaAuth">
      <!-- Sidebar / Nav lateral estilo IG -->
      <nav class="sidebar">
        <div class="sidebar-logo" @click="router.push('/')">
          <span class="logo-txt">SOUNDIG</span>
        </div>

        <div class="nav-links">
          <div class="nav-item" :class="{ active: ruta === '/' }" @click="router.push('/')">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span class="nav-label">Inicio</span>
          </div>
          <div class="nav-item" :class="{ active: ruta === '/buscar' || ruta.startsWith('/buscar') }"
            @click="abrirBuscar">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
            </svg>
            <span class="nav-label">Buscar</span>
          </div>
          <div class="nav-item" :class="{ active: ruta === '/perfil' }" @click="router.push('/perfil')">
            <div class="nav-avatar-wrap">
              <img v-if="fotoMostrada" :src="fotoMostrada" class="nav-avatar" />
              <span v-else class="nav-avatar-ph">{{ inicialNombre }}</span>
            </div>
            <span class="nav-label">Perfil</span>
          </div>
        </div>

        <div class="sidebar-bottom">
          <div class="nav-item logout" @click="cerrarSesion">
            <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" x2="9" y1="12" y2="12"></line>
            </svg>
            <span class="nav-label">Salir</span>
          </div>
        </div>
      </nav>

      <!-- Header móvil -->
      <header class="header-movil">
        <div class="logo-movil" @click="router.push('/')">SOUNDIG</div>
        <div class="movil-right">
          <button class="icon-btn" @click="abrirBuscar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          <div class="movil-avatar" @click="router.push('/perfil')">
            <img v-if="fotoMostrada" :src="fotoMostrada" />
            <span v-else>{{ inicialNombre }}</span>
          </div>
        </div>
      </header>

      <!-- Buscador overlay -->
      <transition name="search-fade">
        <div class="search-overlay" v-if="buscadorAbierto" @click.self="buscadorAbierto = false">
          <div class="search-box">
            <div class="search-input-wrap">
              <span></span>
              <input ref="searchInput" v-model="query" @keyup.enter="submitBuscar" @input="buscar(query)"
                placeholder="Buscar canciones, artistas..." autocomplete="off" />
              <button v-if="query" @click="query = ''; router.push('/')" class="clear-btn">✕</button>
            </div>
          </div>
        </div>
      </transition>
    </template>

    <main :class="{ 'main-auth': esRutaAuth, 'main-content': !esRutaAuth }">
      <RouterView />
    </main>

    <Reproductor v-if="!esRutaAuth" />
    <ToastContainer />

  </div>
</template>

<!--
SECCIÓN DE CONFIGURACIÓN DEL COMPONENTE
Este es el "cerebro" donde se importan las herramientas y se define la lógica
reactiva antes de que la interfaz se dibuje en pantalla.
-->

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useReproductor } from './composables/useReproductor'
import { usePerfilStore } from './stores/usePerfil'
import { useAuthStore } from './stores/useAuth'
import Reproductor from './components/Reproductor.vue'
import ToastContainer from './components/ToastContainer.vue'

const router = useRouter()
const route = useRoute()
const { cancionActual } = useReproductor()
const perfil = usePerfilStore()
const auth = useAuthStore()

const query = ref('')
const buscadorAbierto = ref(false)
const searchInput = ref(null)

const esRutaAuth = computed(() => route.meta.publica === true)
const ruta = computed(() => route.path)
const nombreMostrado = computed(() => auth.usuarioActual?.nombre || perfil.nombre || 'Usuario')
const fotoMostrada = computed(() => perfil.foto || null)
const inicialNombre = computed(() => (nombreMostrado.value?.[0] || 'U').toUpperCase())

async function abrirBuscar() {
  buscadorAbierto.value = true
  await nextTick()
  searchInput.value?.focus()
}

function buscar(valor) {
  if (!valor?.trim()) {
    router.push('/')
    return
  }
  router.push(`/buscar?q=${valor}`)
}

function submitBuscar() {
  buscar(query.value)
  buscadorAbierto.value = false
}

function cerrarSesion() {
  auth.logout()
  router.push('/login')
}
</script>

<style>
@import './assets/style.css';

.app {
  display: flex;
  min-height: 100vh;
  background: var(--bg);
}

/* ── Sidebar ── */
.sidebar {
  width: 220px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 50;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0 1.4rem 1.8rem;
  cursor: pointer;
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-txt {
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  background: linear-gradient(135deg, #fff 0%, #a855f7 60%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0 0.8rem;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.75rem 0.8rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;
  color: var(--text-2);
  font-size: 0.92rem;
  font-weight: 500;
  position: relative;
}

.nav-item:hover {
  background: var(--surface-2);
  color: var(--text);
}

.nav-item.active {
  background: rgba(168, 85, 247, 0.12);
  color: #c084fc;
}

.nav-item.active .nav-icon {
  filter: none;
}

.nav-icon {
  font-size: 1.2rem;
  line-height: 1;
}

.nav-label {
  font-size: 0.9rem;
}

.nav-avatar-wrap {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--surface-3);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid var(--border);
  flex-shrink: 0;
}

.nav-item.active .nav-avatar-wrap {
  border-color: #a855f7;
}

.nav-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nav-avatar-ph {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent);
}

.sidebar-bottom {
  padding: 0 0.8rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  margin-top: 1rem;
}

.nav-item.logout:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
}

/* ── Main content ── */
.main-content {
  margin-left: 220px;
  flex: 1;
  min-height: 100vh;
  padding: 2rem 2.5rem;
  max-width: calc(100vw - 220px);
}

.app.con-reproductor .main-content {
  padding-bottom: 100px;
}

/* ── Auth pages ── */
.app:has(.main-auth) {
  display: block;
}

.main-auth {
  min-height: 100vh;
}

/* ── Header móvil ── */
.header-movil {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  background: rgba(10, 10, 15, 0.92);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  padding: 0.8rem 1.2rem;
  align-items: center;
  justify-content: space-between;
}

.logo-movil {
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  background: linear-gradient(135deg, #fff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  cursor: pointer;
}

.movil-right {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.icon-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.3rem;
  border-radius: 8px;
  transition: background 0.15s;
}

.icon-btn:hover {
  background: var(--surface-2);
}

.movil-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--surface-3);
  border: 1.5px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--accent);
}

.movil-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ── Search overlay ── */
.search-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  z-index: 200;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
}

.search-box {
  width: 100%;
  max-width: 600px;
  padding: 0 1rem;
}

.search-input-wrap {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 14px;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.9rem 1.2rem;
  font-size: 1.1rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(168, 85, 247, 0.2);
}

.search-input-wrap input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: var(--text);
  font-size: 1rem;
  font-family: 'Inter', sans-serif;
}

.search-input-wrap input::placeholder {
  color: var(--text-3);
}

.clear-btn {
  background: none;
  border: none;
  color: var(--text-3);
  cursor: pointer;
  font-size: 0.9rem;
  padding: 0.2rem 0.4rem;
  border-radius: 6px;
  transition: all 0.15s;
}

.clear-btn:hover {
  color: var(--text);
  background: var(--surface-3);
}

.search-fade-enter-active {
  animation: searchIn 0.2s ease;
}

.search-fade-leave-active {
  animation: searchIn 0.15s ease reverse;
}

@keyframes searchIn {
  from {
    opacity: 0;
    transform: scale(0.97);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .header-movil {
    display: flex;
  }

  .main-content {
    margin-left: 0;
    max-width: 100vw;
    padding: 5rem 1rem 1rem;
  }
}
</style>