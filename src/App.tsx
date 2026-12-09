import { defineComponent, watch } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import MainLayout from './layouts/MainLayout';
import { session } from './lib/auth';

const GUEST = ['/', '/sign-in', '/sign-up'];

export default defineComponent({
    name: 'App',
    setup() {
        const route = useRoute();
        const router = useRouter();

        // when the session ends (sign out, expired token), go back to the sign-in page
        watch(() => session.value, (s) => {
            if (!s && !GUEST.includes(route.path)) router.replace('/sign-in');
            if (s && GUEST.includes(route.path)) router.replace('/dashboard');
        });

        // pages for guests render alone; everything else lives inside the layout
        return () => (GUEST.includes(route.path) || !session.value ? <RouterView /> : <MainLayout />);
    },
});
