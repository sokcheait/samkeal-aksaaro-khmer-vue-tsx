import { computed, defineComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { t, type Key } from '../lib/i18n';
import { SAMPLE_CARD, SAMPLE_CARD_RADIUS, SAMPLE_CARD_RATIO } from '../lib/sampleCard';
import { SAMPLE_FACE } from '../lib/sampleFace';
import { SAMPLE_PASSPORT, SAMPLE_PASSPORT_RATIO } from '../lib/samplePassport';

/** [label key, value, is Khmer, left %, top %, width %, height %] — percent of the stage */
type Field = [Key, string, boolean, number, number, number, number];
type DemoId = 'id' | 'passport' | 'face';
type Demo = { id: DemoId; label: Key; method: 'POST'; path: string; ms: number; ratio: number; fields: Field[] };


// The boxes were measured on the sample pictures (lib/sampleCard.ts and lib/samplePassport.ts).
// The values are typed from those pictures, so this is an example and not real output.
const DEMOS: Demo[] = [
    {
        id: 'id',
        label: 'api.id',
        method: 'POST',
        path: '/api/id-card-ocr',
        ms: 412,
        ratio: SAMPLE_CARD_RATIO,
        fields: [
        ['sample.face', '', false, 2.6, 8.6, 21.3, 43.2],
        ['sample.id', '140112931 (01)', false, 67.3, 4.0, 27.7, 6.2],
        ['sample.nameKm', 'លី ចាន់សុភា', true, 24.7, 8.9, 32.7, 5.4],
        ['sample.nameEn', 'LI CHANOPHEA', false, 43.0, 15.3, 18.2, 4.1],
        ['sample.dob', '១៩.០២.១៩៩២', true, 24.7, 20.0, 73.0, 6.0],
        ['sample.pob', 'សង្កាត់ទឹកល្អក់ទី៣ ខណ្ឌទួលគោក ភ្នំពេញ', true, 24.7, 27.3, 64.6, 6.2],
        ['sample.address', 'ផ្ទះ១១០ ផ្លូវ១៩០ ភូមិ ១ សង្កាត់ទឹកល្អក់ទី៣ ខណ្ឌទួលគោក ភ្នំពេញ', true, 24.7, 34.2, 45.8, 13.4],
        ['sample.validity', '១៩.០២.២០២៤ – ១៨.០២.២០៣៤', true, 24.7, 49.1, 52.3, 5.4],
        ['sample.mrz', 'IDKHM1401129313<<<<…', false, 4.7, 66.8, 92.5, 23.3],
        ],
    },
    {
        id: 'passport',
        label: 'api.passport',
        method: 'POST',
        path: '/api/passport-ocr',
        ms: 538,
        ratio: SAMPLE_PASSPORT_RATIO,
        fields: [
        ['sample.face', '', false, 3.05, 27.47, 21.95, 47.07],
        ['sample.passportNo', 'DEMO-000246', false, 78.66, 19.23, 17.56, 4.4],
        ['sample.surname', 'SPECIMEN', false, 33.41, 26.56, 13.05, 4.4],
        ['sample.givenNames', 'SAMPLE PERSON', false, 33.41, 34.62, 20.24, 4.4],
        ['sample.nationality', 'CAMBODIAN', false, 33.41, 42.31, 13.78, 4.21],
        ['sample.dob', '01 JAN 1990', false, 33.41, 50.37, 14.15, 4.4],
        ['sample.sex', 'X', false, 33.41, 58.24, 2.2, 4.03],
        ['sample.issue', '09 OCT 2026', false, 33.41, 65.93, 14.51, 4.21],
        ['sample.expiry', '09 OCT 2036', false, 33.41, 73.99, 14.51, 4.21],
        ['sample.mrz', 'P<DEMO<<NOT<FOR<SCANNING<<<<…', false, 3.05, 84.07, 92.93, 11.36],
        ],
    },
    {
        id: 'face',
        label: 'api.face',
        method: 'POST',
        path: '/api/face-compare',
        ms: 689,
        ratio: SAMPLE_CARD_RATIO,
        fields: [
        ['sample.idPhoto', '', false, 6, 12, 32, 76],
        ['sample.selfie', '', false, 62, 12, 32, 76],
        ['sample.score', '98.7 %', false, 41, 26, 18, 34],
        ['sample.match', 'true', false, 41, 66, 18, 12],
        ],
    },
];

const LANDMARKS: [number, number][] = [
    [34, 40],
    [66, 40],
    [50, 56],
    [38, 72],
    [62, 72],
];

type Segmenter = new (
    locale?: string,
    options?: { granularity: 'grapheme' },
) => { segment(text: string): Iterable<{ segment: string }> };

// split by grapheme so Khmer clusters are not cut in the middle while typing
const graphemes = (text: string): string[] => {
    const Seg = (Intl as unknown as { Segmenter?: Segmenter }).Segmenter;
    return Seg
        ? Array.from(new Seg('km', { granularity: 'grapheme' }).segment(text), (x) => x.segment)
        : Array.from(text);
};

export default defineComponent({
    name: 'OcrDemo',
    props: {
        cardSrc: { type: String, default: SAMPLE_CARD },
        passportSrc: { type: String, default: SAMPLE_PASSPORT },
        faceSrc: { type: String, default: SAMPLE_FACE },
        selfieSrc: { type: String, default: SAMPLE_FACE },
        interval: { type: Number, default: 2400 },
    },
    setup(props) {
        const tab = ref(0);
        const hover = ref<number | null>(null);
        const auto = ref(0);
        const typed = ref('');
        const scored = ref(false);
        const calm = ref(false);

        let manual = false;
        let timer: number | undefined;
        let typer: number | undefined;
        let scoreTimer: number | undefined;

        const current = computed(() => DEMOS[tab.value]);
        const active = computed(() => hover.value ?? auto.value);

        function pick(i: number, byUser = false) {
        if (byUser) manual = true;
        tab.value = i;
        auto.value = 0;
        hover.value = null;
        }

        function type(text: string) {
        clearInterval(typer);
        if (calm.value) {
            typed.value = text;
            return;
        }
        const chars = graphemes(text);
        let n = 0;
        typed.value = '';
        typer = window.setInterval(() => {
            n += 1;
            typed.value = chars.slice(0, n).join('');
            if (n >= chars.length) clearInterval(typer);
        }, 40);
        }

        watch([tab, active], () => type(current.value.fields[active.value]?.[1] ?? ''), {
        immediate: true,
        });

        watch(
        tab,
        (i) => {
            scored.value = false;
            clearTimeout(scoreTimer);
            if (DEMOS[i].id === 'face') {
            scoreTimer = window.setTimeout(() => (scored.value = true), calm.value ? 0 : 900);
            }
        },
        { immediate: true },
        );

        onMounted(() => {
        calm.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (calm.value) {
            typed.value = current.value.fields[active.value]?.[1] ?? '';
            if (current.value.id === 'face') scored.value = true;
            return;
        }
        if (!props.interval) return;
        // walk through the fields, then on to the next demo until the visitor picks one
        timer = window.setInterval(() => {
            if (hover.value !== null) return;
            if (auto.value + 1 < current.value.fields.length) auto.value += 1;
            else if (manual) auto.value = 0;
            else pick((tab.value + 1) % DEMOS.length);
        }, props.interval);
        });

        onBeforeUnmount(() => {
            clearInterval(timer);
            clearInterval(typer);
            clearTimeout(scoreTimer);
        });

        // ---------- stages ----------
        // a sample picture with a bar sweeping over it
        const docStage = (src: string, alt: string, radius?: string) => (
        <>
            <div class="absolute inset-0 drop-shadow-2xl">
            <img src={src} alt={alt} draggable={false} class="size-full select-none object-fill" />
            </div>
            <div
            class="pointer-events-none absolute inset-0 overflow-hidden"
            style={radius ? { borderRadius: radius } : undefined}
            aria-hidden="true"
            >
            <span class="ocr-sweep absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />
            </div>
        </>
        );

        const faceStage = () => (
        <div class="absolute inset-0 bg-gradient-to-br from-page to-accent-soft">
            <div
            class="absolute border-t-2 border-dashed border-accent/50"
            style={{ left: '38%', top: '50%', width: '24%' }}
            />
            {([['6%', props.faceSrc, false], ['62%', props.selfieSrc, true]] as const).map(
            ([left, src, mirror], n) => (
                <div
                key={n}
                class="absolute overflow-hidden rounded-2xl border border-line bg-panel/70 shadow-xl backdrop-blur-sm"
                style={{ left, top: '12%', width: '32%', height: '76%' }}
                >
                <img
                    src={src}
                    alt=""
                    draggable={false}
                    class="size-full object-cover"
                    style={mirror ? { transform: 'scaleX(-1)' } : undefined}
                />
                <span class="ocr-sweep absolute inset-x-0 h-0.5 bg-accent" aria-hidden="true" />
                {LANDMARKS.map(([x, y], i) => (
                    <span
                    key={i}
                    class={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-lg ring-2 ring-white transition-all duration-500 ${
                        scored.value ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                    style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${i * 100}ms` }}
                    aria-hidden="true"
                    />
                ))}
                </div>
            ),
            )}

            <div
            class="absolute flex items-center justify-center"
            style={{ left: '41%', top: '26%', width: '18%', height: '34%' }}
            >
            <div class="relative aspect-square w-full max-w-[7.5rem] rounded-full bg-panel/90 shadow-xl backdrop-blur">
                <svg viewBox="0 0 100 100" class="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="50" cy="50" r="42" fill="none" stroke-width="7" class="stroke-line" />
                <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke-width="7"
                    stroke-linecap="round"
                    class="stroke-accent"
                    stroke-dasharray="264"
                    stroke-dashoffset={scored.value ? 264 * (1 - 0.987) : 264}
                    style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                </svg>
                <span class="absolute inset-0 grid place-items-center font-head text-sm font-bold sm:text-lg">
                {scored.value ? '98.7%' : '…'}
                </span>
            </div>
            </div>

            <div
            class="absolute flex items-center justify-center"
            style={{ left: '41%', top: '66%', width: '18%', height: '12%' }}
            >
            <span
                class={`inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-[0.65rem] font-semibold text-white shadow-lg transition-all duration-500 sm:text-xs ${
                scored.value ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
            >
                <span class="size-1.5 rounded-full bg-white" />
                {t('sample.match')}
            </span>
            </div>
        </div>
        );

        return () => {
            const demo = current.value;
            const rows = demo.fields;

            return (
                <div class="overflow-hidden rounded-3xl border border-line bg-panel shadow-sm">
                {/* Header */}
                <div class="flex items-center justify-between gap-4 border-b border-line bg-accent px-5 py-4 text-accent-on">
                    <div class="min-w-0">
                    <p class="truncate font-head text-base font-semibold tracking-tight">
                        {t('sample.title')}
                    </p>
                    <p class="mt-0.5 truncate font-code text-[11px] opacity-80">
                        {demo.method} · {demo.path}
                    </p>
                    </div>
                    <div class="flex shrink-0 items-center gap-2">
                    <span class="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur">
                        200 OK
                        <span class="opacity-70">· {demo.ms}ms</span>
                    </span>
                    </div>
                </div>

                <div class="p-5 sm:p-6">
                    {/* Tabs */}
                    <div class="mb-5 flex flex-wrap gap-2" role="tablist">
                    {DEMOS.map((d, i) => (
                        <button
                        key={d.id}
                        type="button"
                        role="tab"
                        aria-selected={tab.value === i}
                        onClick={() => pick(i, true)}
                        class={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                            tab.value === i
                            ? 'bg-accent text-accent-on shadow-md'
                            : 'bg-accent-soft text-link hover:brightness-95'
                        }`}
                        >
                        {t(d.label)}
                        </button>
                    ))}
                    </div>

                    {/* Stage */}
                    <div
                    key={demo.id}
                    class="ocr-in relative overflow-hidden rounded-2xl border border-line bg-page shadow-inner"
                    style={{ aspectRatio: String(demo.ratio) }}
                    >
                    {demo.id === 'id' && docStage(props.cardSrc, t('sample.alt'), SAMPLE_CARD_RADIUS)}
                    {demo.id === 'passport' && docStage(props.passportSrc, t('sample.altPassport'))}
                    {demo.id === 'face' && faceStage()}

                    {rows.map(([k, , , x, y, w, h], i) => (
                        <button
                        key={k}
                        type="button"
                        tabindex={-1}
                        aria-label={t(k)}
                        onMouseenter={() => (hover.value = i)}
                        onMouseleave={() => (hover.value = null)}
                        class={`absolute rounded-lg border-2 transition-all duration-200 ${
                            active.value === i
                            ? 'border-accent bg-accent/15 shadow-lg'
                            : 'border-accent/20 bg-transparent hover:border-accent/50'
                        }`}
                        style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                        >
                        {active.value === i && (
                            <span
                            class={`absolute left-0 z-10 whitespace-nowrap rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-on shadow-lg ${
                                y < 12 ? 'top-full mt-1.5' : '-top-7'
                            }`}
                            >
                            {t(k)}
                            </span>
                        )}
                        </button>
                    ))}
                    </div>

                    {/* Fields with typing */}
                    <dl class="mt-5 grid gap-2 sm:grid-cols-2">
                    {rows.map(([k, v, km], i) =>
                        v ? (
                        <div
                            key={`${demo.id}-${k}`}
                            class={`flex items-baseline justify-between gap-3 rounded-xl border border-line bg-page px-3.5 py-2.5 transition ${
                            active.value === i ? 'ring-2 ring-accent/30' : ''
                            }`}
                            onMouseenter={() => (hover.value = i)}
                            onMouseleave={() => (hover.value = null)}
                        >
                            <dt class="shrink-0 text-xs font-medium text-muted">{t(k)}</dt>
                            <dd
                            class="truncate text-right font-khmer text-sm font-semibold text-ink"
                            lang={km ? 'km' : undefined}
                            >
                            {active.value === i ? typed.value : v}
                            {active.value === i && !calm.value && typed.value.length < v.length && (
                                <span class="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-accent" />
                            )}
                            </dd>
                        </div>
                        ) : null,
                    )}
                    </dl>

                    <p class="mt-4 text-center text-xs text-muted">{t('sample.hint')}</p>
                </div>
                </div>
            );
        };
    },
});