import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import MobilePreview from '../views/MobilePreview.vue';

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        redirect: '/preview'
    },
    {
        path: '/home',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/preview',
        name: 'Preview',
        component: MobilePreview
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router
