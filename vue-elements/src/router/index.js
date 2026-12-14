import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import ElementDetailsView from '../views/ElementDetailsView.vue';
import ElementCreateView from '../views/ElementCreateView.vue';
import ElementEditView from '../views/ElementEditView.vue';
import { useAuthStore } from '@/stores/authStore';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/elements/create',
      name: 'element-create',
      component: ElementCreateView,
      meta: { requiresAuth: true }
    },
    {
      path: '/elements/:atomicNumber',
      name: 'element-details',
      component: ElementDetailsView,
      props: true
    },
    {
      path: '/elements/:atomicNumber/edit',
      name: 'element-edit',
      component: ElementEditView,
      meta: { requiresAuth: true },
      props: true
    }
  ]
});

export default router;