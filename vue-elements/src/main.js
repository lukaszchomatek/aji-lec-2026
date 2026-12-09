import { createApp } from 'vue';
import ElementsApp from './ElementsApp.vue';
import router from './router';

const app = createApp(ElementsApp);

app.use(router);
app.mount('#app');