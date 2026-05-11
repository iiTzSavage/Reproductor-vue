<template>
    <div class="auth-page">
        <div class="bg-orbs">
            <div class="orb orb-1"></div>
            <div class="orb orb-2"></div>
            <div class="orb orb-3"></div>
        </div>

        <div class="auth-card">
            <div class="logo-section">
                <div class="logo-text">MUSIC</div>
                <p class="logo-sub">Únete a la comunidad</p>
            </div>

            <h2>Crear cuenta</h2>

            <div class="campos">
                <div class="campo" :class="{ 'campo--active': focusNombre, 'campo--filled': nombre }">
                    <label>
                        Nombre
                    </label>
                    <input
                        v-model="nombre"
                        type="text"
                        placeholder="Tu nombre"
                        @focus="focusNombre = true"
                        @blur="focusNombre = false"
                        @keyup.enter="crearCuenta"
                        id="reg-nombre"
                        autocomplete="name"
                    />
                </div>

                <div class="campo" :class="{ 'campo--active': focusCorreo, 'campo--filled': correo }">
                    <label>
                        Correo electrónico
                    </label>
                    <input
                        v-model="correo"
                        type="email"
                        placeholder="tu@correo.com"
                        @focus="focusCorreo = true"
                        @blur="focusCorreo = false"
                        @keyup.enter="crearCuenta"
                        id="reg-correo"
                        autocomplete="email"
                    />
                </div>

                <div class="campo" :class="{ 'campo--active': focusPassword, 'campo--filled': password }">
                    <label>
                        Contraseña
                    </label>
                    <div class="input-wrapper">
                        <input
                            v-model="password"
                            :type="verPassword ? 'text' : 'password'"
                            placeholder="Mínimo 6 caracteres"
                            @focus="focusPassword = true"
                            @blur="focusPassword = false"
                            @keyup.enter="crearCuenta"
                            id="reg-password"
                            autocomplete="new-password"
                        />
                        <button class="toggle-ver" @click="verPassword = !verPassword" type="button">
                            <svg v-if="verPassword" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        </button>
                    </div>
                    <!-- Indicador de fortaleza -->
                    <div class="strength-bar" v-if="password">
                        <div class="strength-fill" :style="{ width: fortaleza.pct + '%', background: fortaleza.color }"></div>
                    </div>
                    <span class="strength-label" v-if="password" :style="{ color: fortaleza.color }">{{ fortaleza.label }}</span>
                </div>

                <div class="campo" :class="{ 'campo--active': focusConfirmar, 'campo--filled': confirmar }">
                    <label>
                        Confirmar contraseña
                    </label>
                    <div class="input-wrapper">
                        <input
                            v-model="confirmar"
                            :type="verConfirmar ? 'text' : 'password'"
                            placeholder="Repite tu contraseña"
                            @focus="focusConfirmar = true"
                            @blur="focusConfirmar = false"
                            @keyup.enter="crearCuenta"
                            id="reg-confirmar"
                            autocomplete="new-password"
                            :class="{ 'input--match': confirmar && password === confirmar, 'input--no-match': confirmar && password !== confirmar }"
                        />
                        <button class="toggle-ver" @click="verConfirmar = !verConfirmar" type="button">
                            <svg v-if="verConfirmar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        </button>
                            {{ password === confirmar ? 'Coincide' : 'No coincide' }}
                    </div>
                </div>
            </div>

            <transition name="error-slide">
                <div class="error-box" v-if="error">
                    {{ error }}
                </div>
            </transition>

            <button
                class="btn-primary"
                @click="crearCuenta"
                :class="{ 'btn--loading': cargando }"
                :disabled="cargando"
                id="btn-crear-cuenta"
            >
                <span v-if="!cargando">Crear cuenta gratis</span>
                <span v-else class="spinner"></span>
            </button>

            <div class="divider">
                <span></span>
                <p>o</p>
                <span></span>
            </div>

            <p class="link">
                ¿Ya tienes cuenta?
                <span @click="router.push('/login')" id="ir-login">Inicia sesión →</span>
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/useAuth'

const router = useRouter()
const auth = useAuthStore()

const nombre = ref('')
const correo = ref('')
const password = ref('')
const confirmar = ref('')
const error = ref('')
const cargando = ref(false)
const verPassword = ref(false)
const verConfirmar = ref(false)
const focusNombre = ref(false)
const focusCorreo = ref(false)
const focusPassword = ref(false)
const focusConfirmar = ref(false)

const fortaleza = computed(() => {
    const p = password.value
    if (!p) return { pct: 0, color: '#555', label: '' }
    if (p.length < 6) return { pct: 25, color: '#ef4444', label: 'Débil' }
    if (p.length < 10) return { pct: 55, color: '#f59e0b', label: 'Regular' }
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { pct: 100, color: '#10b981', label: 'Fuerte' }
    return { pct: 75, color: '#3b82f6', label: 'Buena' }
})

async function crearCuenta() {
    error.value = ''
    if (!nombre.value || !correo.value || !password.value || !confirmar.value) {
        error.value = 'Por favor llena todos los campos'
        return
    }
    if (password.value !== confirmar.value) {
        error.value = 'Las contraseñas no coinciden'
        return
    }
    if (password.value.length < 6) {
        error.value = 'La contraseña debe tener al menos 6 caracteres'
        return
    }
    cargando.value = true
    await new Promise(r => setTimeout(r, 600))
    const res = auth.registro(nombre.value, correo.value, password.value)
    cargando.value = false
    if (res.ok) {
        router.push('/')
    } else {
        error.value = res.error
    }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* { font-family: 'Inter', sans-serif; box-sizing: border-box; }

.auth-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #060608;
    position: relative;
    overflow: hidden;
    padding: 1.5rem;
}

.bg-orbs { position: absolute; inset: 0; pointer-events: none; }

.orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.15;
    animation: float 8s ease-in-out infinite;
}
.orb-1 {
    width: 400px; height: 400px;
    background: radial-gradient(circle, #7c3aed, transparent);
    top: -100px; left: -100px;
}
.orb-2 {
    width: 350px; height: 350px;
    background: radial-gradient(circle, #059669, transparent);
    bottom: -80px; right: -80px;
    animation-delay: -3s;
}
.orb-3 {
    width: 250px; height: 250px;
    background: radial-gradient(circle, #2563eb, transparent);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    animation-delay: -6s;
}

@keyframes float {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(20px, -20px) scale(1.05); }
    66% { transform: translate(-15px, 15px) scale(0.95); }
}

.auth-card {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 2.5rem 2.2rem;
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    position: relative;
    z-index: 1;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255,255,255,0.05);
    animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
    from { opacity: 0; transform: translateY(30px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}

.logo-section { text-align: center; margin-bottom: 0.1rem; }

.logo-icon {
    font-size: 2.2rem;
    margin-bottom: 0.3rem;
    animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes pulse-glow {
    0%, 100% { filter: drop-shadow(0 0 15px rgba(124, 58, 237, 0.4)); }
    50% { filter: drop-shadow(0 0 30px rgba(124, 58, 237, 0.8)); }
}

.logo-text {
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: 0.3em;
    background: linear-gradient(135deg, #fff 0%, #a78bfa 50%, #60a5fa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.logo-sub {
    font-size: 0.78rem;
    color: rgba(255,255,255,0.35);
    margin-top: 0.3rem;
    letter-spacing: 0.05em;
}

h2 {
    text-align: center;
    font-size: 1.2rem;
    font-weight: 600;
    color: rgba(255,255,255,0.9);
    margin: 0;
}

.campos { display: flex; flex-direction: column; gap: 0.9rem; }

.campo {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    transition: all 0.2s;
}

label {
    font-size: 0.78rem;
    font-weight: 500;
    color: rgba(255,255,255,0.4);
    display: flex;
    align-items: center;
    gap: 0.4rem;
    transition: color 0.2s;
}

.label-icon { font-size: 0.8rem; }

.campo--active label,
.campo--filled label { color: rgba(167, 139, 250, 0.9); }

.input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

input {
    width: 100%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 0.8rem 1rem;
    color: #fff;
    font-size: 0.9rem;
    outline: none;
    transition: all 0.2s;
    font-family: 'Inter', sans-serif;
}

input:focus {
    border-color: rgba(167, 139, 250, 0.6);
    background: rgba(255, 255, 255, 0.08);
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}

input.input--match { border-color: rgba(16, 185, 129, 0.5); }
input.input--no-match { border-color: rgba(239, 68, 68, 0.4); }

input::placeholder { color: rgba(255,255,255,0.2); }

.toggle-ver {
    position: absolute;
    right: 2.5rem;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 0.3rem;
    opacity: 0.5;
    transition: opacity 0.2s;
}
.toggle-ver:hover { opacity: 1; }

.match-icon {
    position: absolute;
    right: 0.7rem;
    font-size: 0.85rem;
}

/* Strength bar */
.strength-bar {
    height: 3px;
    background: rgba(255,255,255,0.08);
    border-radius: 3px;
    overflow: hidden;
}
.strength-fill {
    height: 100%;
    border-radius: 3px;
    transition: all 0.4s ease;
}
.strength-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}

/* Error */
.error-box {
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 10px;
    padding: 0.65rem 1rem;
    font-size: 0.83rem;
    color: #fca5a5;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.error-slide-enter-active { animation: errorIn 0.3s ease; }
.error-slide-leave-active { animation: errorIn 0.2s ease reverse; }
@keyframes errorIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Botón */
.btn-primary {
    background: linear-gradient(135deg, #7c3aed, #059669);
    color: #fff;
    border: none;
    border-radius: 12px;
    padding: 0.9rem;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    margin-top: 0.1rem;
    position: relative;
    overflow: hidden;
    font-family: 'Inter', sans-serif;
}

.btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #6d28d9, #047857);
    opacity: 0;
    transition: opacity 0.2s;
}

.btn-primary:hover::before { opacity: 1; }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 25px rgba(124, 58, 237, 0.35); }
.btn-primary:active { transform: translateY(0); }
.btn-primary:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }

.btn-primary span { position: relative; z-index: 1; }

.spinner {
    display: inline-block;
    width: 18px; height: 18px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    position: relative;
    z-index: 1;
}
@keyframes spin { to { transform: rotate(360deg); } }

.divider {
    display: flex;
    align-items: center;
    gap: 0.8rem;
}
.divider span {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.08);
}
.divider p {
    font-size: 0.78rem;
    color: rgba(255,255,255,0.25);
    margin: 0;
}

.link {
    text-align: center;
    color: rgba(255,255,255,0.4);
    font-size: 0.85rem;
    margin: 0;
}
.link span {
    color: #a78bfa;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.2s;
    margin-left: 0.3rem;
}
.link span:hover {
    color: #c4b5fd;
    text-decoration: underline;
}
</style>
