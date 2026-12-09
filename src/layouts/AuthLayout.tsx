import { defineComponent } from 'vue';
import { RouterLink } from 'vue-router';
import Logo from '../components/Logo';

export default defineComponent({
    name: 'AuthLayout',
    props: { title: { type: String, required: true }, subtitle: String },
    setup(props, { slots }) {
        return () => (
            <div class="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
                <div class="relative hidden flex-col justify-between overflow-hidden bg-table p-12 text-white lg:flex">
                    <RouterLink to="/" class="flex items-center gap-3"><Logo /><span class="font-head text-lg font-bold">Khmer OCR</span></RouterLink>
                    <div>
                        <p class="font-moul text-7xl leading-[1.6] text-accent">អក្សរ<br />ខ្មែរ</p>
                        <p class="mt-6 max-w-sm text-lg leading-8 text-white/70">Photograph a document. Get the text back, line by line.</p>
                    </div>
                </div>
                <div class="grid place-items-center px-6 py-12">
                    <div class="w-full max-w-sm">
                        <RouterLink to="/" class="mb-10 flex items-center gap-3 lg:hidden"><Logo /><span class="font-head text-lg font-bold">Khmer OCR</span></RouterLink>
                        <h1 class="font-head text-3xl font-bold tracking-tight">{props.title}</h1>
                        {props.subtitle && <p class="mt-2 text-muted">{props.subtitle}</p>}
                        <div class="mt-8">{slots.default?.()}</div>
                    </div>
                </div>
            </div>
        );
    },
});
