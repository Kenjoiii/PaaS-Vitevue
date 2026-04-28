import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    { path: '/', name: 'home', component: () => import('@/views/Home.vue') },
    { path: '/book/:id', name: 'book-detail', component: () => import('@/views/BookDetail.vue') },
    { path: '/cart', name: 'cart', component: () => import('@/views/Cart.vue') },
    { path: '/checkout', name: 'checkout', component: () => import('@/views/Checkout.vue') },
]

const router = createRouter({
    routes,
    history: createWebHistory()
})

export default router