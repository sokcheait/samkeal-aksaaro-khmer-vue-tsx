import type { Key } from '../../lib/i18n';

export const card = 'rounded-2xl border border-line bg-panel shadow-sm';
export const kicker = 'text-sm font-semibold uppercase tracking-widest text-brand2';

/** [label key, section id] — used by the header, the menu and the footer */
export const NAV: [Key, string][] = [
    ['nav.features', 'features'],
    ['nav.tools', 'tools'],
    ['nav.api', 'api'],
    ['nav.start', 'start'],
    ['nav.faq', 'faq'],
];

export const Icon = (props: { d: string; class?: string }) => (
    <svg viewBox="0 0 24 24" class={props.class ?? 'size-6'} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d={props.d} />
    </svg>
);