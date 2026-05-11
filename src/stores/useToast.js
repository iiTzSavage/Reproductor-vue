import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
  const toasts = ref([])
  let nextId = 1

  function addToast(mensaje, tipo = 'info', duracion = 3000) {
    const id = nextId++
    toasts.value.push({ id, mensaje, tipo })
    setTimeout(() => {
      removeToast(id)
    }, duracion)
  }

  function removeToast(id) {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  return { toasts, addToast, removeToast }
})
