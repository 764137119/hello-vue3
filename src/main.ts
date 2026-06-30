import { createApp } from 'vue'
import './style.css'
import route from './router/route.ts'
import App from './App.vue'

const app=createApp(App)
app.use(route)
app.mount('#app')
