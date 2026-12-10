import { RouterLink } from 'vue-router';
import OcrDemo from '../../components/OcrDemo';
import { t } from '../../lib/i18n';
import { ghostBtn, primaryBtn } from '../../lib/ui';
import { Icon, kicker } from './shared';

export type Status = 'checking' | 'ok' | 'down';

const dot = { checking: 'bg-muted', ok: 'bg-ok', down: 'bg-bad' } as const;
const CHIPS: [string, 'api.id' | 'api.passport' | 'api.face'][] = [
    ['M3 6h18v12H3zM7 10h4M7 14h8', 'api.id'],
    ['M6 3h12v18H6zM9 9h6M9 13h6', 'api.passport'],
    ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0', 'api.face'],
];

const text = { checking: 'status.checking', ok: 'status.ok', down: 'status.down' } as const;

/** Headline on the left, the live OCR demo on the right. */
export default function Hero(props: { status: Status }) {
    return (
        <section class="relative overflow-hidden">
            <div class="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-accent-soft blur-3xl" aria-hidden="true" />
            <div class="pointer-events-none absolute -left-24 top-40 size-72 rounded-full bg-brand2/10 blur-3xl" aria-hidden="true" />
            <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.05fr]">
                <div>
                    {/* live API status */}
                    <span class="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/80 py-1.5 pl-3 pr-4 text-sm font-semibold text-link shadow-sm backdrop-blur">
                        <span class="relative flex size-2.5">
                            <span class={`absolute inline-flex size-full rounded-full opacity-60 ${dot[props.status]} ${props.status === 'ok' ? 'animate-ping' : ''}`} />
                            <span class={`relative inline-flex size-2.5 rounded-full ${dot[props.status]}`} />
                        </span>
                        {t(text[props.status])}
                    </span>

                    <p class={`${kicker} mt-8`}>Khmer OCR</p>
                    <div class="relative mt-3 inline-block max-w-full">
                        <h1 class="hero-reveal bg-linear-to-br from-link to-brand2 bg-clip-text font-siemreap font-bold text-[clamp(2rem,9vw,4.5rem)] leading-[1.55] text-transparent" lang="km">សម្គាល់អក្សរខ្មែរ</h1>
                        <span class="hero-scan" aria-hidden="true" />
                    </div>
                    <div class="mt-4 h-1 w-20 rounded-full bg-linear-to-r from-accent to-brand2" aria-hidden="true" />

                    <p class="mt-6 max-w-xl text-xl leading-9 text-muted font-siemreap">{t('hero.text')}</p>

                    <div class="mt-8 flex flex-wrap items-center gap-4">
                        <RouterLink to="/sign-up" class={`${primaryBtn} group inline-flex items-center gap-2`}>
                            {t('hero.cta')}
                            <span class="transition group-hover:translate-x-1" aria-hidden="true">→</span>
                        </RouterLink>
                        <a href="#api" class={`${ghostBtn} inline-flex items-center gap-2`}>
                            <Icon d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 7l-2 10" class="size-4" />
                            {t('hero.api')}
                        </a>
                    </div>

                    {/* what it reads */}
                    <ul class="mt-10 flex flex-wrap gap-2">
                        {CHIPS.map(([d, label]) => (
                            <li key={label} class="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-sm font-medium text-muted">
                                <Icon d={d} class="size-4 text-link" />
                                {t(label)}
                            </li>
                        ))}
                    </ul>
                </div>

                <OcrDemo />
            </div>
        </section>
    );
}