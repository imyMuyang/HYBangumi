import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SearchView from '../views/SearchView.vue'
import ItemView from '../views/ItemView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: '每日放送 - HYBangumi' } },
    {
      path: '/search',
      name: 'search',
      component: SearchView,
      meta: { title: '搜索 - HYBangumi' }
    },
    {
      path: '/subject/:id',
      name: 'detail',
      component: ItemView,
      meta: { title: `条目详情 - HYBangumi` }
    }
  ]
})

router.beforeEach((to, from) => {
  if (to.meta?.title) {
    document.title = String(to.meta.title)
  }
})

export default router
