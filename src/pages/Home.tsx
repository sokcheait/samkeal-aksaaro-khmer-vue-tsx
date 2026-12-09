import { defineComponent, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import Logo from '../components/Logo';
import { API } from '../lib/http';
import { TOOLS } from '../lib/nav';
import { ghostBtn, primaryBtn } from '../lib/ui';

const SHOWN = API || window.location.origin;
const CURL = `curl -X POST ${SHOWN}/api/id-card-ocr \\
    -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
    -F "image=@id-card.jpg"`;

const STEPS = [
    ['Create an account', 'Sign up with your name and email.'],
    ['Sign in', 'The API returns a short-lived access token.'],
    ['Send the image', 'Post the photo with the token in the header.'],
];
const ENDPOINTS = [
    ['POST', '/api/id-card-ocr', 'Read an ID card'],
    ['POST', '/api/passport-ocr', 'Read a passport'],
    ['POST', '/api/face-compare', 'Compare two faces'],
    ['GET', '/api/health', 'Check the server'],
];

export default defineComponent({
    name: 'Home',
    setup() {
        const status = ref<'checking' | 'ok' | 'down'>('checking');
        const copied = ref(false);

        onMounted(async () => {
            try {
                const r = await fetch(`${API}/api/health`, { headers: { Accept: 'application/json' } });
                // a 200 that is not JSON means the proxy sent us the app page, not the API
                status.value = r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? 'ok' : 'down';
            } catch { status.value = 'down'; }
        });

        async function copy() {
            try { await navigator.clipboard.writeText(CURL); copied.value = true; setTimeout(() => (copied.value = false), 1500); } catch { /* ignore */ }
        }

        const dot = { checking: 'bg-muted', ok: 'bg-ok', down: 'bg-bad' } as const;
        const text = { checking: 'Checking the server', ok: 'Server is online', down: 'Server is not reachable' } as const;

        return () => (
            <div class="min-h-dvh">
                <header class="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
                    <div class="flex items-center gap-3"><Logo /><span class="whitespace-nowrap font-head text-lg font-bold">Khmer OCR</span></div>
                    <nav class="flex items-center gap-3 whitespace-nowrap sm:gap-5">
                        <RouterLink to="/sign-in" class="text-sm font-medium hover:underline underline-offset-4">Sign in</RouterLink>
                        <RouterLink to="/sign-up" class={`${primaryBtn} !px-4 !py-2 text-sm`}>Create account</RouterLink>
                    </nav>
                </header>

                <main class="mx-auto max-w-6xl px-5 sm:px-8">
                    <section class="py-16 sm:py-24">
                        <div class="relative inline-block max-w-full">
                            <h1 class="hero-reveal font-moul text-[clamp(3.25rem,13vw,9.5rem)] leading-[1.55]" lang="km">អក្សរខ្មែរ</h1>
                            <span class="hero-scan" aria-hidden="true" />
                        </div>
                        <p class="mt-4 max-w-xl text-xl leading-9">
                            Read Khmer ID cards and passports from a photo. You get the text, the card fields, and the box where each line was found.
                        </p>
                        <div class="mt-8 flex flex-wrap items-center gap-4">
                            <RouterLink to="/sign-up" class={primaryBtn}>Create an account</RouterLink>
                            <a href="#start" class={ghostBtn}>See the API</a>
                        </div>
                        <p class="mt-8 flex items-center gap-2 text-sm text-muted">
                            <span class={`size-2.5 rounded-full ${dot[status.value]}`} />{text[status.value]}
                        </p>
                    </section>

                    <section class="pb-20">
                        <h2 class="font-head text-3xl font-bold tracking-tight">What it reads</h2>
                        <ul class="mt-8 border-t border-line">
                            {TOOLS.map((t) => (
                                <li key={t.to} class="grid gap-2 border-b border-line py-6 sm:grid-cols-[18rem_1fr] sm:items-baseline sm:gap-8">
                                    <div>
                                        <p class="font-khmer text-2xl font-bold" lang="km">{t.km}</p>
                                        <p class="text-muted">{t.en}</p>
                                    </div>
                                    <p class="text-lg leading-8">{t.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section id="start" class="scroll-mt-8 pb-20">
                        <h2 class="font-head text-3xl font-bold tracking-tight">Get started</h2>
                        <ol class="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
                            {STEPS.map(([title, desc], i) => (
                                <li key={title} class="sm:px-8 sm:first:pl-0 sm:last:pr-0">
                                    <span class="font-head text-5xl font-bold text-accent">{i + 1}</span>
                                    <p class="mt-3 text-lg font-semibold">{title}</p>
                                    <p class="mt-1 text-muted">{desc}</p>
                                </li>
                            ))}
                        </ol>

                        <div class="mt-10 overflow-hidden rounded-2xl bg-table text-white">
                            <div class="flex items-center justify-between px-5 py-3">
                                <span class="text-sm text-white/60">cURL</span>
                                <button type="button" onClick={copy} class="rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium hover:border-white">
                                    {copied.value ? 'Copied' : 'Copy'}
                                </button>
                            </div>
                            <pre class="overflow-x-auto px-5 pb-6 font-code text-sm leading-7 text-white/90">{CURL}</pre>
                        </div>
                    </section>

                    <section class="pb-24">
                        <h2 class="font-head text-3xl font-bold tracking-tight">Endpoints</h2>
                        <div class="mt-8 border-t border-line">
                            {ENDPOINTS.map(([method, path, desc]) => (
                                <div key={path} class="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 border-b border-line py-4 sm:grid-cols-[4rem_16rem_1fr]">
                                    <span class="font-code text-sm font-medium text-link">{method}</span>
                                    <code class="font-code text-sm">{path}</code>
                                    <p class="col-span-2 text-muted sm:col-span-1">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <footer class="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Khmer OCR</footer>
            </div>
        );
    },
});
