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
      // an example site, alone in the page (the explorer is /docs/sites)
      path: '/docs/sites/:site',
      name: 'site',
      component: () => import('../views/SiteView.vue'),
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
    // same page, another query (the site picked in /docs/sites): stay in place
    if (to.path === from.path) return false;
    return { top: 0 };
  },
});

/* The build writes one HTML file per page (pages/docs/button.html, see
   tools/seo.mjs) and the server answers /docs/button with it. Opened by its
   file name, or with a slash at the end, it is still /docs/button. */
router.beforeEach((to) => {
  const path = to.path.replace(/^\/pages(\/.+)\.html$/, '$1').replace(/\/index\.html$/, '/');
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (clean !== to.path) return { path: clean || '/', query: to.query, hash: to.hash, replace: true };
});

export default router;
