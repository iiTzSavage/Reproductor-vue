/*
 * main.js: es el punto de entrada de toda la app. Sin él no arranca nada. 
 * Aquí se registra Vue, Vue Router y Pinia.
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/style.css'

createApp(App)
  .use(createPinia())
  .use(router)
  .mount('#app')

