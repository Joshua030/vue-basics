import { createApp } from 'vue'
import App from './App.vue'

const app = createApp({
  data() {
    return {
      count: 0,
    }
  },
  template: `<button @click="count++">{{ count }}</button>`,
})

createApp(App).mount('#app')
// app.mount('#app')
