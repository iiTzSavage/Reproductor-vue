<template>
  <div class="tarjeta" @click="reproducirCancion" :class="{ 'tarjeta--activa': esActual }">
    <!-- Número o icono reproduciendo -->
    <div class="tarjeta-num">
      <span v-if="!esActual" class="num-texto">{{ numero }}</span>
      <div v-else-if="reproduciendo" class="bars">
        <span></span><span></span><span></span>
      </div>
      <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="play-ico">
        <path d="M8 5v14l11-7z"/>
      </svg>
    </div>

    <!-- Portada -->
    <div class="tarjeta-cover">
      <img :src="cancion.album.cover_medium" :alt="cancion.title" />
    </div>

    <!-- Info -->
    <div class="tarjeta-info">
      <p class="tarjeta-titulo" :class="{ activa: esActual }">{{ cancion.title }}</p>
      <div class="tarjeta-meta">
        <span class="tarjeta-artista" @click.stop="router.push(`/artista/${cancion.artist.id}`)">
          {{ cancion.artist.name }}
        </span>
        <span class="dot">·</span>
        <span class="tarjeta-album" @click.stop="router.push(`/album/${cancion.album.id}`)">
          {{ cancion.album.title }}
        </span>
      </div>
    </div>

    <!-- Acciones -->
    <div class="tarjeta-acciones">
      <button class="accion-btn fav-btn" @click.stop="perfil.toggleCancionFavorita(cancion)">
        {{ perfil.esCancionFavorita(cancion.id) ? '❤️' : '🤍' }}
      </button>
      <span class="tarjeta-dur" :class="{ activa: esActual }">{{ duracion }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useReproductor } from '../composables/useReproductor'
import { usePerfilStore } from '../stores/usePerfil'

const props = defineProps({
  cancion: { type: Object, required: true },
  lista: { type: Array, default: () => [] },
  index: { type: Number, default: null }
})

const router = useRouter()
const { reproducir, cancionActual, reproduciendo } = useReproductor()
const perfil = usePerfilStore()

const esActual = computed(() => cancionActual.value?.id === props.cancion.id)
const numero = computed(() => props.index != null ? props.index + 1 : '')

const duracion = computed(() => {
  const seg = props.cancion.duration
  const m = Math.floor(seg / 60)
  const s = seg % 60
  return `${m}:${s.toString().padStart(2, '0')}`
})

function reproducirCancion() {
  reproducir(props.cancion, props.lista || [])
}
</script>

<style scoped>
.tarjeta {
  display: grid;
  grid-template-columns: 32px 44px 1fr auto;
  align-items: center;
  gap: 0.9rem;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
  position: relative;
}

.tarjeta:hover {
  background: var(--surface-2);
}

.tarjeta--activa {
  background: rgba(168,85,247,0.06);
}

/* Número */
.tarjeta-num {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  flex-shrink: 0;
}

.num-texto {
  font-size: 0.85rem;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
  transition: opacity 0.15s;
}

.tarjeta:hover .num-texto { opacity: 0; }
.tarjeta:hover .play-ico { display: block !important; }

.play-ico {
  color: var(--text);
  display: none;
  position: absolute;
  left: 15px;
}

/* Barras animadas (reproduciendo) */
.bars {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 14px;
}

.bars span {
  display: block;
  width: 3px;
  background: var(--accent);
  border-radius: 2px;
  animation: bar-bounce 0.8s ease-in-out infinite;
}
.bars span:nth-child(1) { height: 60%; animation-delay: 0s; }
.bars span:nth-child(2) { height: 100%; animation-delay: 0.15s; }
.bars span:nth-child(3) { height: 40%; animation-delay: 0.3s; }

@keyframes bar-bounce {
  0%, 100% { transform: scaleY(0.5); }
  50% { transform: scaleY(1); }
}

/* Cover */
.tarjeta-cover {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.tarjeta-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s;
}
.tarjeta:hover .tarjeta-cover img { transform: scale(1.05); }

/* Info */
.tarjeta-info {
  min-width: 0;
  flex: 1;
}

.tarjeta-titulo {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s;
  margin-bottom: 0.2rem;
}

.tarjeta:hover .tarjeta-titulo,
.tarjeta-titulo.activa {
  color: var(--text);
}

.tarjeta-titulo.activa { color: #c084fc; }

.tarjeta-meta {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: nowrap;
  overflow: hidden;
}

.tarjeta-artista, .tarjeta-album {
  font-size: 0.8rem;
  color: var(--text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s;
}

.tarjeta-artista:hover { color: var(--text); text-decoration: underline; }
.tarjeta-album:hover { color: var(--text-2); text-decoration: underline; }

.dot {
  color: var(--text-3);
  font-size: 0.7rem;
  flex-shrink: 0;
}

/* Acciones */
.tarjeta-acciones {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
}

.accion-btn {
  background: none;
  border: none;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 6px;
  opacity: 0;
  transition: all 0.15s;
  line-height: 1;
}

.tarjeta:hover .accion-btn,
.tarjeta--activa .accion-btn { opacity: 1; }

.fav-btn:hover { transform: scale(1.2); }

.tarjeta-dur {
  font-size: 0.8rem;
  color: var(--text-3);
  min-width: 36px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.tarjeta-dur.activa { color: #c084fc; }

/* Móvil */
@media (max-width: 480px) {
  .tarjeta {
    grid-template-columns: 36px 1fr auto;
    gap: 0.7rem;
    padding: 0.6rem 0.5rem;
  }
  .tarjeta-cover { display: none; }
  .tarjeta-album, .dot { display: none; }
  .accion-btn { opacity: 1; }
  .tarjeta-dur { display: none; }
}
</style>