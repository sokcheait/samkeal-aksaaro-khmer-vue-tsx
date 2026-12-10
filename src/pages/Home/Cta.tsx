import { RouterLink } from 'vue-router';
import { t } from '../../lib/i18n';

export default function Cta() {
    return (
        <section class="reveal mx-auto max-w-6xl px-5 pb-24 sm:px-8">
            <div class="relative overflow-hidden rounded-3xl bg-accent p-8 text-accent-on sm:p-12">
                <div class="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/15" aria-hidden="true" />
                <div class="pointer-events-none absolute -bottom-20 right-28 size-48 rounded-full bg-brand2/40 blur-2xl" aria-hidden="true" />
                <div class="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                    <div>
                        <h2 class="font-head text-2xl font-bold tracking-tight sm:text-3xl">{t('cta.title')}</h2>
                        <p class="mt-2 opacity-90">{t('cta.text')}</p>
                    </div>
                    <RouterLink to="/sign-up" class="shrink-0 rounded-full bg-panel px-6 py-3 font-semibold text-ink transition hover:shadow-lg">{t('hero.cta')}</RouterLink>
                </div>
            </div>
        </section>
    );
}