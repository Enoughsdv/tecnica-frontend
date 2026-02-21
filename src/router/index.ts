import { createRouter, createWebHistory } from 'vue-router';

const routes = [
    {
        path: '/',
        name: 'dashboard',
        component: () => import('@/views/Dashboard.vue'),
    },
    {
        path: '/products',
        name: 'products',
        component: () => import('@/views/ProductList.vue'),
    },
    {
        path: '/products/create',
        name: 'create-product',
        component: () => import('@/views/ProductForm.vue'),
    },
    {
        path: '/categories',
        name: 'categories',
        component: () => import('@/views/CategoryList.vue'),
    },
    {
        path: '/categories/create',
        name: 'create-category',
        component: () => import('@/views/CategoryForm.vue'),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;