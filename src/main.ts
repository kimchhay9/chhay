import { Viewscores } from '@/components/Viewscores.vue';
import { createApp } from 'vue';
import './assets/main.css'
import App from './App.vue';
import './fonts.css'
import './output.css'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import router from './router'; // if using Vue Router
import 'primeicons/primeicons.css'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import Viewscores from '@/components/Viewscores.vue';
  // if using Vuex or Pinia

// Create Vue app instance
const app = createApp(App);
app.use(PrimeVue,{
      theme: {
        preset: Aura
    }

})

// Use plugins (optional)
app.use(router);


app.mount('#app');
