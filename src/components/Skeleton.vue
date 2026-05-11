<template>
  <div class="skeleton-lista">
    <div class="skeleton-item" v-for="n in cantidad" :key="n">
      <div class="skeleton-img"></div>
      <div class="skeleton-info">
        <div class="skeleton-titulo"></div>
        <div class="skeleton-subtitulo"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  cantidad: {
    type: Number,
    default: 5
  }
})
</script>

<style scoped>
.skeleton-lista {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem 1rem;
  border-radius: 4px;
}

.skeleton-img {
  width: 55px;
  height: 55px;
  border-radius: 3px;
  flex-shrink: 0;
  background: #1a1a1a;
  background: linear-gradient(90deg, #1a1a1a 25%, #252525 50%, #1a1a1a 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-titulo {
  height: 14px;
  width: 60%;
  border-radius: 4px;
  background: #1a1a1a;
  background: linear-gradient(90deg, #1a1a1a 25%, #252525 50%, #1a1a1a 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-subtitulo {
  height: 12px;
  width: 40%;
  border-radius: 4px;
  background: #1a1a1a;
  background: linear-gradient(90deg, #1a1a1a 25%, #252525 50%, #1a1a1a 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite 0.2s;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>