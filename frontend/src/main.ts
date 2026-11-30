import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import '@/assets/auth.css'
import '@/assets/home.css'
import '@/assets/table-create.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
