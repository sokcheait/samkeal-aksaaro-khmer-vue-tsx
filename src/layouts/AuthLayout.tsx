import { defineComponent } from 'vue';
import { RouterLink } from 'vue-router';
import Logo from '../components/Logo';

export default defineComponent({
    name: 'AuthLayout',
    props: { title: { type: String, required: true }, subtitle: String },
    setup(props, { slots }) {
        return () => (
            <div class="relative grid min-h-dvh place-items-center overflow-hidden bg-page px-5 py-12">
                <div class="pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full bg-accent-soft blur-3xl" aria-hidden="true" />
                <div class="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-brand2/10 blur-3xl" aria-hidden="true" />

                <div class="relative w-full max-w-md">
                    <RouterLink to="/" class="mb-8 flex items-center justify-center gap-3">
                        <Logo /><span class="font-head text-lg font-bold">Khmer OCR</span>
                    </RouterLink>
                    <div class="rounded-3xl border border-line bg-panel p-8 shadow-sm sm:p-10">
                        <h1 class="font-head text-3xl font-bold tracking-tight">{props.title}</h1>
                        {props.subtitle && <p class="mt-2 text-muted">{props.subtitle}</p>}
                        <div class="mt-8">{slots.default?.()}</div>
                    </div>
                    <p class="mt-6 text-center font-moul text-2xl text-link" lang="km">អក្សរខ្មែរ</p>
                </div>
            </div>
        );
    },
});
