//Maneja todo el audio de la app

import { ref, computed } from 'vue'

const cancionActual = ref(null)
const reproduciendo = ref(false)
const progreso = ref(0)
const volumen = ref(1)
const cola = ref([])
const indiceActual = ref(0)
const tiempoActualSeg = ref(0)

let audio = null

function iniciarAudio() {
  if (audio) {
    audio.pause()
    audio.removeEventListener('timeupdate', actualizarProgreso)
    audio.removeEventListener('ended', siguiente)
  }

  audio = new Audio(cancionActual.value.preview)
  audio.volume = volumen.value

  audio.addEventListener('timeupdate', actualizarProgreso)
  audio.addEventListener('ended', siguiente)

  audio.addEventListener('canplay', () => {
    audio.play()
    reproduciendo.value = true
  })
}

function reproducir(cancion, lista = []) {
  if (lista.length > 0) {
    cola.value = lista
    indiceActual.value = lista.findIndex(c => c.id === cancion.id)
  }
  cancionActual.value = cancion
  progreso.value = 0
  tiempoActualSeg.value = 0
  iniciarAudio()
}

function togglePlay() {
  if (!audio) return
  if (reproduciendo.value) {
    audio.pause()
    reproduciendo.value = false
  } else {
    audio.play().then(() => {
      reproduciendo.value = true
    })
  }
}

function siguiente() {
  if (cola.value.length === 0) return
  indiceActual.value = (indiceActual.value + 1) % cola.value.length
  cancionActual.value = cola.value[indiceActual.value]
  progreso.value = 0
  iniciarAudio()
}

function anterior() {
  if (cola.value.length === 0) return
  indiceActual.value = (indiceActual.value - 1 + cola.value.length) % cola.value.length
  cancionActual.value = cola.value[indiceActual.value]
  progreso.value = 0
  iniciarAudio()
}

function actualizarProgreso() {
  if (!audio || !audio.duration) return
  tiempoActualSeg.value = audio.currentTime
  progreso.value = (audio.currentTime / audio.duration) * 100
}

function buscarPosicion(e) {
  if (!audio || !audio.duration) return
  const barra = e.currentTarget
  const rect = barra.getBoundingClientRect()
  const x = e.clientX - rect.left
  const porcentaje = x / rect.width
  audio.currentTime = porcentaje * audio.duration
  progreso.value = porcentaje * 100
}

function cambiarVolumen(e) {
  volumen.value = parseFloat(e.target.value)
  if (audio) audio.volume = volumen.value
}

const tiempoActual = computed(() => {
  const t = tiempoActualSeg.value
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
})

const duracionTotal = computed(() => {
  if (!cancionActual.value) return '0:00'
  const seg = cancionActual.value.duration
  const m = Math.floor(seg / 60)
  const s = seg % 60
  return `${m}:${s.toString().padStart(2, '0')}`
})

export function useReproductor() {
  return {
    cancionActual,
    reproduciendo,
    progreso,
    volumen,
    reproducir,
    togglePlay,
    siguiente,
    anterior,
    buscarPosicion,
    cambiarVolumen,
    tiempoActual,
    duracionTotal
  }
}