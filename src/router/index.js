import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Lesson from '../views/Lesson.vue'
import Quiz from '../views/Quiz.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/lesson/:id',
    name: 'Lesson',
    component: Lesson
  },
  {
    path: '/quiz',
    name: 'Quiz',
    component: Quiz
  },

  // 🔥 防呆：避免白畫面
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router