import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Todo from '@/views/Todo.vue'
import Details from '@/views/Details.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/todo', name: 'Todo', component: Todo },
  { path: '/todo/details/:id', name: 'Details', component: Details, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router