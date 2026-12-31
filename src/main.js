import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { i18n, applyDocumentLocale, getInitialLocale } from './i18n'
import './assets/main.css'

applyDocumentLocale(getInitialLocale())

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')
