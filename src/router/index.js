// Define las rutas de la aplicación
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/useAuth'

import Inicio    from '../views/Inicio.vue'
import Buscar    from '../views/Buscar.vue'
import Artista   from '../views/Artista.vue'
import Album     from '../views/Album.vue'
import Perfil    from '../views/Perfil.vue'
import Login     from '../views/Login.vue'
import Registro  from '../views/Registro.vue'

const routes = [
  // Rutas públicas
  { path: '/login',    component: Login,   meta: { publica: true } },
  { path: '/registro', component: Registro, meta: { publica: true } },

  // Rutas privadas
  { path: '/',              component: Inicio  },
  { path: '/buscar',        component: Buscar  },
  { path: '/artista/:id',   component: Artista },
  { path: '/album/:id',     component: Album   },
  { path: '/perfil',        component: Perfil  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guardia de navegación global
router.beforeEach((to) => {
  const auth = useAuthStore()

  const rutaPrivada = !to.meta.publica
  const noAutenticado = !auth.estaAutenticado

  if (rutaPrivada && noAutenticado) {
    // Redirige al login si intenta acceder a ruta privada sin sesión
    return { path: '/login' }
  }

  if (to.meta.publica && auth.estaAutenticado) {
    // Si ya está autenticado y va al login/registro, redirige al inicio
    return { path: '/' }
  }
})

export default router