<template>
  <div class="buscador-wrapper">
    <span class="icono">🔍</span>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      placeholder="Artistas, canciones..."
      class="buscador"
    />
  </div>
</template>

<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>

<style scoped>
.buscador-wrapper {
  display: flex;
  align-items: center;
  background: #1a1a1a;
  border-radius: 4px;
  padding: 0.8rem 1.2rem;
  margin-bottom: 2rem;
  border: 1px solid #222;
  transition: border 0.3s;
}

.buscador-wrapper:focus-within {
  border: 1px solid #555;
}

.icono {
  margin-right: 0.8rem;
  font-size: 0.9rem;
  opacity: 0.5;
}

.buscador {
  background: transparent;
  border: none;
  color: white;
  font-size: 1rem;
  width: 100%;
  outline: none;
  letter-spacing: 0.03em;
}

.buscador::placeholder {
  color: #555;
}
</style>