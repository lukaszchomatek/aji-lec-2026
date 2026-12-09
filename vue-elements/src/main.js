import { createApp } from 'vue';
import { createPinia } from 'pinia';

import ElementsApp from './ElementsApp.vue';
import router from './router';

const app = createApp(ElementsApp);

app.use(createPinia());
app.use(router);

app.mount('#app');