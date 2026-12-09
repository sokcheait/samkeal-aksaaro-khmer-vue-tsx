import { defineComponent, onBeforeUnmount, reactive, ref, shallowRef } from 'vue';
import Spinner from '../components/Spinner';
import { authFetch } from '../lib/auth';
import { errorMessage } from '../lib/http';
import { ghostBtn, primaryBtn } from '../lib/ui';
import type { FaceCompareData } from '../types';

const MAX_MB = 10;
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];
type Slot = 'id' | 'selfie';

export default defineComponent({
    name: 'FaceCompare',
    setup() {
        const files = reactive<Record<Slot, File | null>>({ id: null, selfie: null });
        const previews = reactive<Record<Slot, string>>({ id: '', selfie: '' });
        const loading = ref(false);
        const error = ref('');
        const data = shallowRef<FaceCompareData | null>(null);
        let ac: AbortController | null = null;

        onBeforeUnmount(() => { ac?.abort(); (['id', 'selfie'] as Slot[]).forEach((s) => previews[s] && URL.revokeObjectURL(previews[s])); });

        function pick(slot: Slot, f?: File | null) {
            if (!f) return;
            error.value = ''; data.value = null;
            if (!ACCEPT.includes(f.type)) { error.value = 'Please choose a JPG, PNG or WebP image.'; return; }
            if (f.size > MAX_MB * 1024 * 1024) { error.value = `Each image must be smaller than ${MAX_MB} MB.`; return; }
            if (previews[slot]) URL.revokeObjectURL(previews[slot]);
            files[slot] = f; previews[slot] = URL.createObjectURL(f);
        }

        async function compare() {
            if (!files.id || !files.selfie || loading.value) return;
            ac?.abort();
            const mine = (ac = new AbortController());
            loading.value = true; error.value = ''; data.value = null;
            try {
                const body = new FormData();
                body.append('id_image', files.id);
                body.append('selfie', files.selfie);
                const r = await authFetch('/api/face-compare', { method: 'POST', body, signal: mine.signal });
                const isJson = (r.headers.get('content-type') ?? '').includes('application/json');
                const j = isJson ? await r.json() : null;
                if (mine.signal.aborted) return;
                if (!r.ok) throw new Error(errorMessage(j, `Compare failed (HTTP ${r.status}).`));
                const d = (j?.data ?? j) as FaceCompareData;
                if (typeof d?.score !== 'number') throw new Error('The server returned an unexpected response.');
                data.value = d;
            } catch (e) {
                if (mine.signal.aborted) return;
                error.value = e instanceof Error ? e.message : 'Compare failed.';
            } finally { if (ac === mine) loading.value = false; }
        }

        const unit = (n: number) => Math.min(100, Math.max(0, n * 100));
        const slot = (s: Slot, title: string) => (
            <label class="block cursor-pointer">
                <span class="mb-2 block text-sm text-white/60">{title}</span>
                <span class="grid min-h-56 place-items-center overflow-hidden rounded-md border border-dashed border-white/25 transition hover:border-accent">
                    {previews[s]
                        ? <img src={previews[s]} alt={title} class="block max-h-72 w-full object-contain" />
                        : <span class="px-4 text-center text-sm text-white/60">Click to choose a photo</span>}
                </span>
                <input type="file" accept={ACCEPT.join(',')} class="sr-only"
                       onChange={(e) => pick(s, (e.target as HTMLInputElement).files?.[0])} />
            </label>
        );

        return () => {
            const d = data.value;
            return (
                <div class="space-y-10">
                    <header>
                        <p class="font-khmer text-lg text-muted" lang="km">ប្រៀបធៀបមុខ</p>
                        <h1 class="font-head text-4xl font-bold tracking-tight">Face compare</h1>
                        <p class="mt-2 max-w-xl text-lg text-muted">Check that the photo on an ID and a selfie show the same person.</p>
                    </header>

                    <div class="rounded-[1.75rem] bg-table p-5 text-white sm:p-6">
                        <div class="grid gap-5 sm:grid-cols-2">{slot('id', 'Photo on the ID')}{slot('selfie', 'Selfie')}</div>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <button type="button" disabled={!files.id || !files.selfie || loading.value} onClick={compare}
                                class={`${primaryBtn} flex items-center gap-2`}>
                            {loading.value && <Spinner />}{loading.value ? 'Comparing' : 'Compare faces'}
                        </button>
                        {loading.value && <button type="button" class={ghostBtn} onClick={() => { ac?.abort(); loading.value = false; }}>Cancel</button>}
                    </div>
                    {error.value && <p role="alert" class="rounded-md bg-bad-soft px-4 py-3 text-bad">{error.value}</p>}

                    {d && (
                        <section aria-live="polite" class="border-t border-line pt-8">
                            <p class={`font-head text-4xl font-bold tracking-tight ${d.match ? 'text-ok' : 'text-bad'}`}>
                                {d.match ? 'Same person' : 'Different people'}
                            </p>
                            <p class="mt-2 text-lg">
                                Similarity <strong>{d.score.toFixed(3)}</strong>. Scores from <strong>{d.threshold.toFixed(3)}</strong> count as a match.
                            </p>
                            <div class="relative mt-6 h-2 max-w-xl rounded-full bg-line" role="meter" aria-valuemin={0} aria-valuemax={1}
                                 aria-valuenow={d.score} aria-label="Similarity score">
                                <div class={`h-full rounded-full ${d.match ? 'bg-ok' : 'bg-bad'}`} style={{ width: `${unit(d.score)}%` }} />
                                <span class="absolute -top-1.5 h-5 w-0.5 bg-ink" style={{ left: `${unit(d.threshold)}%` }} />
                            </div>
                            <p class="mt-4 text-muted">
                                {d.needs_review ? 'The score is close to the threshold. Compare both photos by eye before you decide.' : 'The score is clearly on one side of the threshold.'}
                            </p>
                        </section>
                    )}
                </div>
            );
        };
    },
});
