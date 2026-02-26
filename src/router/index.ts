import {createRouter, createWebHistory} from '@ionic/vue-router';
import {RouteRecordRaw} from 'vue-router';
import LoginPage from '../views/LoginPage.vue'
import TabsPage from "@/views/TabsPage.vue";
import RegisterPage from "@/views/RegisterPage.vue";
import RecoverPasswordPage from "@/views/RecoverPasswordPage.vue";

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        redirect: "/login"
    },
    {
        path: "/login",
        name: "Login | CornHub",
        component: LoginPage
    },
    {
        path: "/register",
        name: "Register | CornHub",
        component: RegisterPage
    },
    {
        path: "/recover-password",
        name: "Password recovery | CornHub",
        component: RecoverPasswordPage
    },
    {
        path: "/tabs",
        component: TabsPage,
        children: [
            {
                path: "/profile",
                component: () => import("@/views/ProfilePage.vue")
            },
            {
                path: "/search",
                component: () => import("@/views/SearchPage.vue")
            },
            {
                path: "/videos",
                component: () => import("@/views/VideosPage.vue")
            },
            {
                path: "/messages",
                component: () => import("@/views/MessagesPage.vue"),
            },
            {
                path: "/messages/cornuser67",
                component: () => import("@/views/MessagesIndividual.vue"),
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router
