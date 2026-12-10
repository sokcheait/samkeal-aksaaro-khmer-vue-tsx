import { t, type Key } from '../../lib/i18n';
import { card } from './shared';

const STATS: [string, Key][] = [['3', 'stat.tools'], ['2', 'stat.langs'], ['JSON', 'stat.json']];

export default function Stats() {
    return (
        <section class="reveal mx-auto max-w-6xl px-5 sm:px-8">
            <div class={`${card} grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
                {STATS.map(([n, l]) => (
                    <div key={l} class="px-6 py-6 text-center">
                        <p class="font-head text-3xl font-bold text-link">{n}</p>
                        <p class="mt-1 text-sm text-muted">{t(l)}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}