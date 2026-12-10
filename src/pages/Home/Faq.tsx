import { t, type Key } from '../../lib/i18n';
import { card, kicker } from './shared';

const FAQ: [Key, Key][] = [['faq.1.q', 'faq.1.a'], ['faq.2.q', 'faq.2.a'], ['faq.3.q', 'faq.3.a'], ['faq.4.q', 'faq.4.a']];

export default function Faq() {
    return (
        <section id="faq" class="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24 sm:px-8">
            <div class="reveal text-center">
                <p class={kicker}>{t('faq.kicker')}</p>
                <h2 class="mt-2 font-head text-3xl font-bold tracking-tight">{t('faq.title')}</h2>
            </div>
            <div class="reveal mt-10 space-y-3">
                {FAQ.map(([q, a]) => (
                    <details key={q} class={`${card} group px-6 py-4`}>
                        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                            {t(q)}
                            <span class="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-xl text-link transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                        </summary>
                        <p class="mt-3 leading-7 text-muted">{t(a)}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}