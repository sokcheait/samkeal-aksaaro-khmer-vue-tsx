import { t, type Key } from '../../lib/i18n';
import { card, kicker } from './shared';

const STEPS: [Key, Key][] = [['steps.1.t', 'steps.1.d'], ['steps.2.t', 'steps.2.d'], ['steps.3.t', 'steps.3.d']];

export default function Steps() {
    return (
        <section id="start" class="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
            <div class="reveal">
                <p class={kicker}>{t('steps.kicker')}</p>
                <h2 class="mt-2 font-head text-3xl font-bold tracking-tight">{t('steps.title')}</h2>
            </div>
            <ol class="relative mt-10 grid gap-5 sm:grid-cols-3">
                {STEPS.map(([title, desc], i) => (
                    <li key={title} class={`reveal ${card} relative p-6`} style={{ transitionDelay: `${i * 100}ms` }}>
                        {/* filled chip: the accent stays a background, never text */}
                        <span class="grid size-12 place-items-center rounded-full bg-accent font-head text-xl font-bold text-accent-on">{i + 1}</span>
                        <p class="mt-5 text-lg font-semibold">{t(title)}</p>
                        <p class="mt-1 text-muted">{t(desc)}</p>
                        {i < STEPS.length - 1 && <span class="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-xl text-link sm:block" aria-hidden="true">›</span>}
                    </li>
                ))}
            </ol>
        </section>
    );
}