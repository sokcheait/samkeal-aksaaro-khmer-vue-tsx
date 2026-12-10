import { defineComponent } from 'vue';
import { RouterLink } from 'vue-router';
import { primaryBtn } from '../lib/ui';

export default defineComponent({
    name: 'NotFound',
    setup() {
        return () => (
            <div class="grid min-h-80 place-items-center text-center">
                <div class="rounded-3xl border border-line bg-panel px-10 py-12 shadow-sm">
                    <p class="font-moul text-6xl leading-[1.6] text-link">404</p>
                    <p class="mt-2 text-muted">This page does not exist. Check the address or go back home.</p>
                    <RouterLink to="/" class={`${primaryBtn} mt-6 inline-block`}>Go home</RouterLink>
                </div>
            </div>
        );
    },
});
