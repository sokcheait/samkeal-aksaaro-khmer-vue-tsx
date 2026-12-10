import { t, type Key } from '../../lib/i18n';
import { card, Icon, kicker } from './shared';

const FEATURES: [Key, Key][] = [
    ['feat.1.t', 'feat.1.d'], ['feat.2.t', 'feat.2.d'], ['feat.3.t', 'feat.3.d'],
    ['feat.4.t', 'feat.4.d'], ['feat.5.t', 'feat.5.d'], ['feat.6.t', 'feat.6.d'],
];

const FEATURE_ICONS = [
    'M4 6h16M4 12h10M4 18h16', // text lines
    'M4 4h6M4 4v6M20 4h-6M20 4v6M4 20h6M4 20v-6M20 20h-6M20 20v-6', // corners
    'M8 4H6a2 2 0 0 0-2 2v2m0 8v2a2 2 0 0 0 2 2h2m8-16h2a2 2 0 0 1 2 2v2m0 8v2a2 2 0 0 1-2 2h-2M9 12h6', // fields
    'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0', // face
    'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z', // lock
    'M8 9l-4 3 4 3M16 9l4 3-4 3M13 7l-2 10', // code
];

export default function Features() {
    return (
        <section id="features" class="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24 sm:px-8">
            <div class="reveal">
                <p class={kicker}>{t('feat.kicker')}</p>
                <h2 class="mt-2 max-w-2xl font-head text-3xl font-bold tracking-tight">{t('feat.title')}</h2>
            </div>
            <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map(([title, desc], i) => (
                    <li key={title} class={`reveal ${card} p-6 transition hover:-translate-y-1 hover:shadow-md`} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                        <span class="grid size-11 place-items-center rounded-xl bg-accent-soft text-link"><Icon d={FEATURE_ICONS[i]} /></span>
                        <p class="mt-5 text-lg font-semibold">{t(title)}</p>
                        <p class="mt-1.5 leading-7 text-muted">{t(desc)}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}