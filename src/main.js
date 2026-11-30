import './assets/main.css'          // charge Tailwind dans toute l'application

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())   // le store est installé au démarrage
app.use(router)

app.mount('#app')