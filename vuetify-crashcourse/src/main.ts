/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components


// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'
import App from './App.vue'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
