/**
 * DESCRIPCIÓN: Este archivo es un store global (Pinia) que controla el registro, 
 * inicio y cierre de sesión de los usuarios. Guarda las credenciales de forma 
 * persistente en localStorage para recordar quién está conectado.
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {

    const usuarios = ref(
        JSON.parse(localStorage.getItem('auth_usuarios') || '[]')
    )

    const usuarioActual = ref(
        JSON.parse(localStorage.getItem('auth_actual') || 'null')
    )

    const estaAutenticado = computed(() => usuarioActual.value !== null)

    function registro(nombre, correo, password) {
        const existe = usuarios.value.find(u => u.correo === correo)
        if (existe) return { ok: false, error: 'El correo ya está registrado' }

        const nuevoUsuario = { id: Date.now(), nombre, correo, password }
        usuarios.value.push(nuevoUsuario)
        localStorage.setItem('auth_usuarios', JSON.stringify(usuarios.value))

        usuarioActual.value = { id: nuevoUsuario.id, nombre, correo }
        localStorage.setItem('auth_actual', JSON.stringify(usuarioActual.value))

        localStorage.setItem('perfil_nombre', nombre)

        return { ok: true }
    }

    function login(correo, password) {
        const usuario = usuarios.value.find(
            u => u.correo === correo && u.password === password
        )
        if (!usuario) return { ok: false, error: 'Correo o contraseña incorrectos' }

        usuarioActual.value = { id: usuario.id, nombre: usuario.nombre, correo }
        localStorage.setItem('auth_actual', JSON.stringify(usuarioActual.value))

        localStorage.setItem('perfil_nombre', usuario.nombre)

        return { ok: true }
    }

    function logout() {
        usuarioActual.value = null
        localStorage.removeItem('auth_actual')
    }

    return {
        usuarioActual,
        estaAutenticado,
        registro,
        login,
        logout
    }
})