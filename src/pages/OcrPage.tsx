import { defineComponent, onBeforeUnmount, ref, shallowRef, type PropType } from 'vue';
import Spinner from '../components/Spinner';
import { authFetch } from '../lib/auth';
import { addHistory } from '../lib/history';
import { errorMessage } from '../lib/http';
import { ghostBtn, primaryBtn } from '../lib/ui';
import { PLACES } from '../lib/nav';
import { ENDPOINTS } from '../endpoints';
import type { EndpointId, OcrResponse } from '../types';

const MAX_MB = 10;
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];

const show = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v));

export default defineComponent({
    name: 'OcrPage',
    props: { endpoint: { type: String as PropType<EndpointId>, required: true } },
    setup(props) {
        const ep = ENDPOINTS.find((e) => e.id === props.endpoint)!;
        const file = shallowRef<File | null>(null);
        const preview = ref('');
        const size = ref({ w: 0, h: 0 });
        const loading = ref(false);
        const step = ref(0);
        const error = ref('');
        const result = shallowRef<OcrResponse | null>(null);
        const raw = ref<unknown>(null);
        const seconds = ref(0);
        const tab = ref<'Fields' | 'Lines' | 'JSON'>('Fields');
        const dragging = ref(false);
        let ac: AbortController | null = null;
        let timer = 0;

        onBeforeUnmount(() => {
            ac?.abort();
            clearInterval(timer);
            if (preview.value) URL.revokeObjectURL(preview.value);
        });

        function pick(f?: File | null) {
            if (!f) return;
            error.value = ''; result.value = null;
            if (!ACCEPT.includes(f.type)) { error.value = 'Please choose a JPG, PNG or WebP image.'; return; }
            if (f.size > MAX_MB * 1024 * 1024) { error.value = `The image must be smaller than ${MAX_MB} MB.`; return; }
            if (preview.value) URL.revokeObjectURL(preview.value);
            file.value = f;
            preview.value = URL.createObjectURL(f);
        }

        function reset() {
            ac?.abort();
            if (preview.value) URL.revokeObjectURL(preview.value);
            file.value = null; preview.value = ''; result.value = null; error.value = ''; loading.value = false;
        }

        async function scan() {
            const f = file.value;
            if (!f || loading.value) return;
            ac?.abort();
            const mine = (ac = new AbortController());
            loading.value = true; error.value = ''; result.value = null; tab.value = 'Fields'; step.value = 0;
            clearInterval(timer);
            timer = window.setInterval(() => (step.value = (step.value + 1) % ep.steps.length), 1800);
            const t0 = performance.now();
            try {
                const body = new FormData();
                body.append('image', f);
                const r = await authFetch(ep.path, { method: 'POST', body, signal: mine.signal });
                const isJson = (r.headers.get('content-type') ?? '').includes('application/json');
                const j = isJson ? await r.json() : null;
                if (mine.signal.aborted) return;

                if (r.status === 404 && typeof j?.detail === 'string' && j.detail.includes('not found in the image')) {
                    throw new Error(`This is not a ${ep.id === 'id-card' ? 'ID card' : 'passport'}. Please upload another image.`);
                }
                if (!r.ok) throw new Error(errorMessage(j, `Scan failed (HTTP ${r.status}).`));
                if (!j) throw new Error('The server did not return JSON. Check the proxy for this route.');
                const data = (j.data ?? j) as OcrResponse;
                seconds.value = (performance.now() - t0) / 1000;
                raw.value = j; result.value = data;
                addHistory({ endpoint: ep.id, file: f.name, ok: true, lines: data.lines?.length ?? 0, seconds: seconds.value });
            } catch (e) {
                if (mine.signal.aborted) return;
                error.value = e instanceof Error ? e.message : 'Scan failed.';
                addHistory({ endpoint: ep.id, file: f.name, ok: false, lines: 0, seconds: 0, error: error.value });
            } finally {
                if (ac === mine) { loading.value = false; clearInterval(timer); }
            }
        }

        const tabBtn = (name: typeof tab.value) => (
            <button key={name} type="button" onClick={() => (tab.value = name)} aria-pressed={tab.value === name}
                    class={`border-b-2 pb-1 text-sm font-medium transition ${tab.value === name ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
                {name}
            </button>
        );

        const renderResult = () => {
            const data = result.value!;
            const fields = Object.entries(data).filter(([k]) => k !== 'lines');
            return (
                <div>
                    <div class="flex items-end justify-between border-b border-line pb-3">
                        <div class="flex gap-5">{(['Fields', 'Lines', 'JSON'] as const).map(tabBtn)}</div>
                        <span class="text-sm text-muted">Read in {seconds.value.toFixed(1)} s</span>
                    </div>
                    <div class="max-h-[32rem] overflow-auto">
                        {tab.value === 'Fields' && (fields.length ? (
                            <dl>
                                {fields.map(([k, v]) => (
                                    <div key={k} class="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                                        <dt class="text-sm capitalize text-muted">{k.replace(/_/g, ' ')}</dt>
                                        <dd class="break-words font-khmer text-lg font-medium">{show(v) || '–'}</dd>
                                    </div>
                                ))}
                            </dl>
                        ) : <p class="py-6 text-muted">The server returned no fields for this image.</p>)}
                        {tab.value === 'Lines' && (
                            <ol>
                                {(data.lines ?? []).map((l, i) => (
                                    <li key={i} class="grid grid-cols-[2rem_1fr] gap-2 border-b border-line py-2.5">
                                        <span class="text-sm text-muted">{i + 1}</span>
                                        <span class="font-khmer">{l.text}</span>
                                    </li>
                                ))}
                            </ol>
                        )}
                        {tab.value === 'JSON' && <pre class="overflow-x-auto py-4 font-code text-xs leading-6">{JSON.stringify(raw.value, null, 2)}</pre>}
                    </div>
                </div>
            );
        };

        const place = PLACES.find((p) => p.to === `/${ep.id}`)!;
        const corner = 'pointer-events-none absolute size-6 border-accent';

        return () => (
            <div class="space-y-10">
                <header>
                    <p class="font-khmer text-lg text-muted" lang="km">{place.km}</p>
                    <h1 class="font-head text-4xl font-bold tracking-tight">{ep.name}</h1>
                    <p class="mt-2 max-w-xl text-lg text-muted">{ep.desc}</p>
                </header>

                <div class="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    {/* the light table: the document sits on a dark surface */}
                    <div class="space-y-4">
                        <div class="rounded-[1.75rem] bg-table p-5 text-white">
                            {!file.value ? (
                                <label
                                    onDragover={(e: DragEvent) => { e.preventDefault(); dragging.value = true; }}
                                    onDragleave={() => (dragging.value = false)}
                                    onDrop={(e: DragEvent) => { e.preventDefault(); dragging.value = false; pick(e.dataTransfer?.files?.[0]); }}
                                    class={`relative grid min-h-72 cursor-pointer place-items-center p-6 text-center transition ${dragging.value ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                                    <span class={`${corner} left-0 top-0 border-l-2 border-t-2`} />
                                    <span class={`${corner} right-0 top-0 border-r-2 border-t-2`} />
                                    <span class={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
                                    <span class={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
                                    <span>
                                        <span class="block text-lg font-medium">Drop a photo here, or click to choose</span>
                                        <span class="mt-1 block text-sm text-white/60">JPG, PNG or WebP, up to {MAX_MB} MB</span>
                                    </span>
                                    <input type="file" accept={ACCEPT.join(',')} class="sr-only"
                                           onChange={(e) => pick((e.target as HTMLInputElement).files?.[0])} />
                                </label>
                            ) : (
                                <div class="relative">
                                    <img src={preview.value} alt="The selected document" class={`block w-full rounded-md ${loading.value ? 'opacity-60' : ''}`}
                                         onLoad={(e) => { const i = e.target as HTMLImageElement; size.value = { w: i.naturalWidth, h: i.naturalHeight }; }} />
                                    {/* boxes of the recognised lines, drawn in percent of the image */}
                                    {result.value && size.value.w > 0 && (result.value.lines ?? []).map(({ box: [x1, y1, x2, y2] }, i) => (
                                        <span key={i} class="animate-box pointer-events-none absolute rounded-sm border border-accent bg-accent/15"
                                              style={{ left: `${(x1 / size.value.w) * 100}%`, top: `${(y1 / size.value.h) * 100}%`,
                                                       width: `${((x2 - x1) / size.value.w) * 100}%`, height: `${((y2 - y1) / size.value.h) * 100}%` }} />
                                    ))}
                                </div>
                            )}
                            {file.value && <p class="mt-3 truncate text-sm text-white/60">{file.value.name}</p>}
                        </div>

                        <div class="flex flex-wrap items-center gap-3">
                            <button type="button" disabled={!file.value || loading.value} onClick={scan} class={`${primaryBtn} flex items-center gap-2`}>
                                {loading.value && <Spinner />}{loading.value ? ep.steps[step.value] : 'Read document'}
                            </button>
                            {loading.value && <button type="button" class={ghostBtn} onClick={() => { ac?.abort(); loading.value = false; clearInterval(timer); }}>Cancel</button>}
                            {file.value && !loading.value && <button type="button" class={ghostBtn} onClick={reset}>Choose another photo</button>}
                        </div>
                        {error.value && <p role="alert" class="rounded-md bg-bad-soft px-4 py-3 text-bad">{error.value}</p>}
                    </div>

                    <div>
                        {result.value ? renderResult() : (
                            <div class="border-t border-line pt-6 text-muted">
                                <p class="text-lg text-ink">Results appear here</p>
                                <p class="mt-1">Choose a photo and read it. The fields come back as a list, and each line is boxed on the image.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    },
});
