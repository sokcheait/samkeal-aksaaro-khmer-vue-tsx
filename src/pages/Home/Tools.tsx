import { RouterLink } from 'vue-router';
import { placeDesc, placeName, t } from '../../lib/i18n';
import { TOOLS } from '../../lib/nav';
import { card, kicker } from './shared';

export default function Tools() {
    return (
        <section id="tools" class="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
            <div class="reveal">
                <p class={kicker}>{t('tools.kicker')}</p>
                <h2 class="mt-2 font-head text-3xl font-bold tracking-tight">{t('tools.title')}</h2>
            </div>
            <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {TOOLS.map((tool, i) => (
                    <li key={tool.to} class="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                        <RouterLink to="/sign-up" class={`${card} group block h-full p-6 transition hover:-translate-y-1 hover:border-link hover:shadow-md`}>
                            <span class="grid size-11 place-items-center rounded-xl bg-accent-soft font-head text-lg font-bold text-link">{i + 1}</span>
                            <span class="mt-5 block font-khmer text-2xl font-bold" lang="km">{tool.km}</span>
                            <span class="mt-1 block font-medium text-link">{placeName(tool)}</span>
                            <span class="mt-3 block leading-7 text-muted">{placeDesc(tool)}</span>
                            <span class="mt-5 inline-block text-sm font-semibold text-link transition group-hover:translate-x-1">→</span>
                        </RouterLink>
                    </li>
                ))}
            </ul>
        </section>
    );
}