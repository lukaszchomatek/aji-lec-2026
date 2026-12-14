import { createApp } from 'vue';
import { createPinia } from 'pinia';

import ElementsApp from './ElementsApp.vue';
import router from './router';
import { useAuthStore } from './stores/authStore.js';

router.beforeEach(to => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return {
      name: 'login',
      query: {
        redirect: to.fullPath
      }
    };
  }
});

const app = createApp(ElementsApp);

app.use(createPinia());
app.use(router);

app.mount('#app');