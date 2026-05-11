<template>
  <div class="reproductor" v-if="cancionActual">
    <!-- Portada y título -->
    <div class="rep-info">
      <div class="rep-cover-wrap">
        <img :src="cancionActual.album.cover_small" :alt="cancionActual.title" class="rep-cover" />
        <div class="rep-cover-glow" :style="{ backgroundImage: `url(${cancionActual.album.cover_small})` }"></div>
      </div>
      <div class="rep-texto">
        <p class="rep-titulo">{{ cancionActual.title }}</p>
        <p class="rep-artista">{{ cancionActual.artist.name }}</p>
      </div>
      <button class="rep-fav" @click="perfil.toggleCancionFavorita(cancionActual)">
        {{ perfil.esCancionFavorita(cancionActual.id) ? '❤️' : '🤍' }}
      </button>
    </div>

    <!-- Controles centrales -->
    <div class="rep-controles">
      <div class="rep-btns">
        <button class="rep-btn" @click="anterior" title="Anterior">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/>
          </svg>
        </button>
        <button class="rep-btn rep-play" @click="togglePlay">
          <svg v-if="!reproduciendo" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </button>
        <button class="rep-btn" @click="siguiente" title="Siguiente">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>
      </div>

      <!-- Barra de progreso -->
      <div class="rep-progreso">
        <span class="rep-tiempo">{{ tiempoActual }}</span>
        <div class="rep-barra" @click="buscarPosicion" ref="barra">
          <div class="rep-relleno" :style="{ width: progreso + '%' }">
            <div class="rep-thumb"></div>
          </div>
        </div>
        <span class="rep-tiempo">{{ duracionTotal }}</span>
      </div>
    </div>

    <!-- Volumen -->
    <div class="rep-volumen">
      <span class="vol-icon">{{ volumen === 0 ? '🔇' : volumen < 0.5 ? '🔉' : '🔊' }}</span>
      <div class="vol-track">
        <div class="vol-fill" :style="{ width: volumen * 100 + '%' }"></div>
        <input
          type="range" min="0" max="1" step="0.01"
          :value="volumen"
          @input="cambiarVolumen"
          class="vol-range"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useReproductor } from '../composables/useReproductor'
import { usePerfilStore } from '../stores/usePerfil'

const {
  cancionActual,
  reproduciendo,
  progreso,
  volumen,
  togglePlay,
  siguiente,
  anterior,
  buscarPosicion,
  cambiarVolumen,
  tiempoActual,
  duracionTotal
} = useReproductor()

const perfil = usePerfilStore()
</script>

<style scoped>
.reproductor {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  height: 80px;
  background: rgba(14,14,20,0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-top: 1px solid rgba(255,255,255,0.07);
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  padding: 0 1.5rem;
  gap: 1rem;
  z-index: 100;
}

/* Info */
.rep-info {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  min-width: 0;
}

.rep-cover-wrap {
  position: relative;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
}

.rep-cover {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

.rep-cover-glow {
  position: absolute;
  inset: -4px;
  border-radius: 10px;
  background-size: cover;
  background-position: center;
  filter: blur(8px) opacity(0.5);
  z-index: 0;
}

.rep-texto { flex: 1; min-width: 0; }
.rep-titulo {
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--text);
}
.rep-artista {
  font-size: 0.75rem;
  color: var(--text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 0.15rem;
}

.rep-fav {
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  padding: 0.3rem;
  border-radius: 6px;
  transition: transform 0.15s;
  flex-shrink: 0;
}
.rep-fav:hover { transform: scale(1.2); }

/* Controles */
.rep-controles {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.rep-btns {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.rep-btn {
  background: none;
  border: none;
  color: var(--text-2);
  cursor: pointer;
  padding: 0.4rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.rep-btn:hover { color: var(--text); background: rgba(255,255,255,0.07); }

.rep-play {
  background: #fff !important;
  color: #000 !important;
  width: 36px;
  height: 36px;
  border-radius: 50% !important;
  transition: transform 0.15s, box-shadow 0.15s !important;
}
.rep-play:hover { transform: scale(1.08) !important; box-shadow: 0 0 20px rgba(168,85,247,0.4) !important; }

/* Progreso */
.rep-progreso {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  max-width: 420px;
}

.rep-tiempo {
  font-size: 0.72rem;
  color: var(--text-3);
  min-width: 32px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.rep-barra {
  flex: 1;
  height: 4px;
  background: rgba(255,255,255,0.12);
  border-radius: 4px;
  cursor: pointer;
  position: relative;
  transition: height 0.15s;
}
.rep-barra:hover { height: 6px; }

.rep-relleno {
  height: 100%;
  background: linear-gradient(90deg, #a855f7, #3b82f6);
  border-radius: 4px;
  position: relative;
  transition: width 0.1s linear;
}

.rep-thumb {
  position: absolute;
  right: -5px;
  top: 50%;
  transform: translateY(-50%);
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff;
  opacity: 0;
  transition: opacity 0.15s;
  box-shadow: 0 0 6px rgba(168,85,247,0.6);
}
.rep-barra:hover .rep-thumb { opacity: 1; }

/* Volumen */
.rep-volumen {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  justify-content: flex-end;
}

.vol-icon {
  font-size: 0.9rem;
  opacity: 0.7;
}

.vol-track {
  width: 90px;
  height: 4px;
  background: rgba(255,255,255,0.12);
  border-radius: 4px;
  position: relative;
  cursor: pointer;
}

.vol-fill {
  height: 100%;
  background: linear-gradient(90deg, #a855f7, #3b82f6);
  border-radius: 4px;
  pointer-events: none;
}

.vol-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  margin: 0;
}

/* Tablet */
@media (max-width: 768px) {
  .reproductor {
    grid-template-columns: 1fr 1.5fr;
    height: auto;
    padding: 0.8rem 1rem;
  }
  .rep-volumen { display: none; }
  .rep-progreso { max-width: 100%; }
}

/* Móvil */
@media (max-width: 480px) {
  .reproductor {
    grid-template-columns: 1fr;
    gap: 0.6rem;
    padding: 0.8rem 1rem;
  }
  .rep-info { width: 100%; }
  .rep-controles { width: 100%; }
}
</style>