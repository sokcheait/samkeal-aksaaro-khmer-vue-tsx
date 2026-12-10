import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue';
import { API } from '../../lib/http';
import { t } from '../../lib/i18n';
import Api from './Api';
import Cta from './Cta';
import Faq from './Faq';
import Features from './Features';
import Footer from './Footer';
import Header from './Header';
import Hero, { type Status } from './Hero';
import { Icon, NAV } from './shared';
import Stats from './Stats';
import Steps from './Steps';
import Tools from './Tools';

/** Landing page: owns the page-level state (API status, scroll spy, reveal-on-scroll, back to top). */
export default defineComponent({
    name: 'Home',
    setup() {
        const root = ref<HTMLDivElement | null>(null);
        const status = ref<Status>('checking');
        const spy = ref('');
        const showTop = ref(false);

        let reveal: IntersectionObserver | undefined;
        let sections: IntersectionObserver | undefined;
        const onScroll = () => { showTop.value = window.scrollY > 700; };

        onMounted(async () => {
            // fade sections in once, and mark the section that is on screen in the menu
            if (root.value) {
                reveal = new IntersectionObserver((entries) => {
                    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); reveal?.unobserve(e.target); } });
                }, { threshold: 0.12 });
                root.value.querySelectorAll('.reveal').forEach((el) => reveal!.observe(el));

                sections = new IntersectionObserver((entries) => {
                    entries.forEach((e) => { if (e.isIntersecting) spy.value = e.target.id; });
                }, { rootMargin: '-40% 0px -55% 0px' });
                NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el) sections!.observe(el); });
            }
            window.addEventListener('scroll', onScroll, { passive: true });

            try {
                const r = await fetch(`${API}/api/health`, { headers: { Accept: 'application/json' } });
                // a 200 that is not JSON means the proxy sent us the app page, not the API
                status.value = r.ok && (r.headers.get('content-type') ?? '').includes('application/json') ? 'ok' : 'down';
            } catch { status.value = 'down'; }
        });

        onBeforeUnmount(() => {
            reveal?.disconnect();
            sections?.disconnect();
            window.removeEventListener('scroll', onScroll);
        });

        return () => (
            <div ref={root} class="min-h-dvh bg-page">
                <Header spy={spy.value} />

                <main id="top">
                    <Hero status={status.value} />
                    <Stats />
                    <Features />
                    <Tools />
                    <Api />
                    <Steps />
                    <Faq />
                    <Cta />
                </main>

                <Footer />

                {showTop.value && (
                    <a href="#top" aria-label={t('foot.top')} title={t('foot.top')}
                       class="fixed bottom-6 right-6 z-30 grid size-11 place-items-center rounded-full bg-accent text-accent-on shadow-lg transition hover:-translate-y-0.5">
                        <Icon d="m6 14 6-6 6 6" class="size-5" />
                    </a>
                )}
            </div>
        );
    },
});