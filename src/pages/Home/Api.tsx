import { defineComponent, ref } from 'vue';
import { API } from '../../lib/http';
import { t, type Key } from '../../lib/i18n';
import { kicker } from './shared';

const SHOWN = API || window.location.origin;

type Tab = { method: 'GET' | 'POST'; path: string; label: Key; files: [string, string][] };
const TABS: Tab[] = [
    { method: 'POST', path: '/api/id-card-ocr', label: 'api.id', files: [['image', 'id-card.jpg']] },
    { method: 'POST', path: '/api/passport-ocr', label: 'api.passport', files: [['image', 'passport.jpg']] },
    { method: 'POST', path: '/api/face-compare', label: 'api.face', files: [['image1', 'face-a.jpg'], ['image2', 'face-b.jpg']] },
    { method: 'GET', path: '/api/health', label: 'api.health', files: [] },
];
const KINDS = ['cURL', 'JavaScript', 'Python'] as const;
type Kind = (typeof KINDS)[number];

function snippet(tab: Tab, kind: Kind) {
    const url = `${SHOWN}${tab.path}`;
    if (kind === 'cURL') {
        if (tab.method === 'GET') return `curl ${url}`;
        const forms = tab.files.map(([k, f]) => `-F "${k}=@${f}"`).join(' \\\n    ');
        return `curl -X POST ${url} \\\n    -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\\n    ${forms}`;
    }
    if (kind === 'JavaScript') {
        if (tab.method === 'GET') return `const res = await fetch('${url}');\nconsole.log(await res.json());`;
        const append = tab.files.map(([k, f]) => `form.append('${k}', ${k === 'image' ? 'file' : k}); // ${f}`).join('\n');
        return `const form = new FormData();\n${append}\n\nconst res = await fetch('${url}', {\n    method: 'POST',\n    headers: { Authorization: 'Bearer YOUR_ACCESS_TOKEN' },\n    body: form,\n});\nconsole.log(await res.json());`;
    }
    if (tab.method === 'GET') return `import requests\n\nres = requests.get('${url}')\nprint(res.json())`;
    const files = tab.files.map(([k, f]) => `'${k}': open('${f}', 'rb')`).join(', ');
    return `import requests\n\nres = requests.post(\n    '${url}',\n    headers={'Authorization': 'Bearer YOUR_ACCESS_TOKEN'},\n    files={${files}},\n)\nprint(res.json())`;
}

/** Endpoint tabs with copyable cURL / JavaScript / Python samples. */
export default defineComponent({
    name: 'HomeApi',
    setup() {
        const tab = ref(0);
        const kind = ref<Kind>('cURL');
        const copied = ref(false);

        async function copy() {
            try {
                await navigator.clipboard.writeText(snippet(TABS[tab.value], kind.value));
                copied.value = true;
                setTimeout(() => (copied.value = false), 1500);
            } catch { /* ignore */ }
        }

        return () => (
            <section id="api" class="scroll-mt-20 bg-panel py-24">
                <div class="reveal mx-auto max-w-6xl px-5 sm:px-8">
                    <p class={kicker}>{t('api.kicker')}</p>
                    <h2 class="mt-2 font-head text-3xl font-bold tracking-tight">{t('api.title')}</h2>
                    <div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Endpoints">
                        {TABS.map((tb, i) => (
                            <button key={tb.path} type="button" role="tab" aria-selected={tab.value === i} onClick={() => (tab.value = i)}
                                class={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                                    tab.value === i ? 'bg-accent text-accent-on' : 'bg-accent-soft text-link hover:brightness-95'}`}>
                                {t(tb.label)}
                            </button>
                        ))}
                    </div>
                    <div class="mt-5 overflow-hidden rounded-2xl bg-table text-white">
                        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
                            <div class="flex gap-1" role="tablist" aria-label="Language">
                                {KINDS.map((k) => (
                                    <button key={k} type="button" role="tab" aria-selected={kind.value === k} onClick={() => (kind.value = k)}
                                        class={`rounded-full px-3 py-1 text-sm font-medium transition ${kind.value === k ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white'}`}>{k}</button>
                                ))}
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="hidden font-code text-sm text-white/60 sm:block">{TABS[tab.value].method} {TABS[tab.value].path}</span>
                                <button type="button" onClick={copy}
                                        class="rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium transition hover:border-white">
                                    {copied.value ? t('api.copied') : t('api.copy')}
                                </button>
                            </div>
                        </div>
                        <pre class="overflow-x-auto px-5 py-6 font-code text-sm leading-7 text-white/90">{snippet(TABS[tab.value], kind.value)}</pre>
                    </div>
                </div>
            </section>
        );
    },
});