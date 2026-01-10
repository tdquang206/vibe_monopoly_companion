import { mount } from 'svelte'
import './app.css'
import './smui.css'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/material-icons/index.css'
import App from './App.svelte'
import { registerSW } from 'virtual:pwa-register'

registerSW({ immediate: true })

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
