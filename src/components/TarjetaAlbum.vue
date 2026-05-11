<template>
  <div class="album-card" @click="router.push(`/album/${album.id}`)">
    <div class="album-img-wrap">
      <img :src="album.cover_medium" :alt="album.title" />
      <button class="fav-btn" @click.stop="perfil.toggleAlbumFavorito(album)">
        {{ perfil.esAlbumFavorito(album.id) ? '❤️' : '🤍' }}
      </button>
      <div class="play-overlay">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
    <p class="album-titulo" :title="album.title">{{ album.title }}</p>
    <p class="album-artista">{{ album.artist?.name || 'Varios Artistas' }}</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { usePerfilStore } from '../stores/usePerfil'

const props = defineProps({
  album: { type: Object, required: true }
})

const router = useRouter()
const perfil = usePerfilStore()
</script>

<style scoped>
.album-card {
  cursor: pointer;
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.album-card:hover {
  transform: translateY(-4px);
}

.album-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
}

.album-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.album-card:hover .album-img-wrap img {
  transform: scale(1.05);
}

.play-overlay {
  position: absolute;
  bottom: 8px;
  right: 8px;
  width: 40px;
  height: 40px;
  background: var(--accent);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0,0,0,0.4);
}

.play-overlay svg {
  margin-left: 3px;
}

.fav-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0,0,0,0.4);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  cursor: pointer;
  z-index: 2;
  opacity: 0;
  transition: all 0.2s;
  backdrop-filter: blur(4px);
}

.album-card:hover .fav-btn {
  opacity: 1;
}

.fav-btn:hover {
  transform: scale(1.1);
  background: rgba(0,0,0,0.6);
}

.album-card:hover .play-overlay {
  opacity: 1;
  transform: translateY(0);
}

.album-titulo {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 0.4rem;
}

.album-artista {
  font-size: 0.8rem;
  color: var(--text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
