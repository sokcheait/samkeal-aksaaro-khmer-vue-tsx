import { createRouter, createWebHistory } from 'vue-router';
import { session } from './lib/auth';
import Home from './pages/Home/Index';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import OcrPage from './pages/OcrPage';
import FaceCompare from './pages/FaceCompare';
import NotFound from './pages/NotFound';

const GUEST = ['/', '/sign-in', '/sign-up'];

export const router = createRouter({
    // '/' in dev, '/vue-tsx/' in the Docker/Vercel build
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', component: Home },
        { path: '/sign-in', component: Login },
        { path: '/sign-up', component: Register },
        { path: '/dashboard', component: Dashboard },
        { path: '/id-card', component: OcrPage, props: { endpoint: 'id-card' } },
        { path: '/passport', component: OcrPage, props: { endpoint: 'passport' } },
        { path: '/face-compare', component: FaceCompare },
        { path: '/:pathMatch(.*)*', component: NotFound },
    ],
});

// signed out -> sign-in (remembering where you wanted to go); signed in -> skip the guest pages
router.beforeEach((to) => {
    const signedIn = !!session.value;
    const guestPage = GUEST.includes(to.path);
    if (!signedIn && !guestPage) {
        return { path: '/sign-in', query: to.path === '/' ? {} : { next: to.fullPath } };
    }
    if (signedIn && guestPage) return '/dashboard';
});

// Vue Router shows the home page as '/vue-tsx/'. Put the slash-less address back.
const BARE_BASE = import.meta.env.BASE_URL.replace(/\/$/, '');   // '' in dev, '/vue-tsx' in the build

router.afterEach((to) => {
    if (BARE_BASE && to.path === '/') {
        history.replaceState(history.state, '', BARE_BASE + to.fullPath.slice(1));
    }
});