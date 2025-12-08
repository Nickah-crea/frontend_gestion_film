import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

import './assets/scss/main.scss';

document.documentElement.setAttribute('data-theme', 'light')

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');

