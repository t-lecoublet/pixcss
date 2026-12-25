import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/docs',
      redirect: '/docs/getting-started',
    },
    {
      path: '/docs/:slug',
      name: 'docs',
      component: () => import('../views/DocsView.vue'),
    },
    {
      // anything else: the "Page not found" of the documentation
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/DocsView.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    // "#section" links: leave room for the sticky header
    if (to.hash) return { el: to.hash, top: 80 };
    return { top: 0 };
  },
});

export default router;
