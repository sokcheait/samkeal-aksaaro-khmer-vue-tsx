import { computed, defineComponent } from 'vue';
import { RouterLink } from 'vue-router';
import { clearHistory, history } from '../lib/history';
import { session } from '../lib/auth';
import { TOOLS } from '../lib/nav';
import { linkBtn } from '../lib/ui';

const card = 'rounded-2xl border border-line bg-panel shadow-sm';

export default defineComponent({
    name: 'Dashboard',
    setup() {
        const total = computed(() => history.value.length);
        const done = computed(() => history.value.filter((h) => h.ok));
        const avg = computed(() => (done.value.length ? done.value.reduce((a, h) => a + h.seconds, 0) / done.value.length : 0));
        const rate = computed(() => (total.value ? Math.round((done.value.length / total.value) * 100) : 0));

        return () => (
            <div class="space-y-12">
                {/* greeting banner */}
                <header class="relative overflow-hidden rounded-3xl bg-accent p-8 text-accent-on sm:p-10">
                    <div class="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/15" aria-hidden="true" />
                    <div class="pointer-events-none absolute -bottom-20 right-24 size-48 rounded-full bg-brand2/40 blur-2xl" aria-hidden="true" />
                    <div class="relative">
                        <p class="text-sm font-medium opacity-90">Dashboard</p>
                        <h1 class="mt-1 font-head text-3xl font-bold tracking-tight sm:text-4xl">Hello, {session.value?.user.name}</h1>
                        <p class="mt-3 max-w-2xl text-lg opacity-95">
                            {total.value === 0
                                ? 'No scans yet. Pick a document below to read your first one.'
                                : `You have run ${total.value} ${total.value === 1 ? 'scan' : 'scans'} on this device.`}
                        </p>
                    </div>
                </header>

                {/* stat cards */}
                <section class="grid gap-5 sm:grid-cols-3" aria-label="Summary">
                    {[
                        ['Total scans', String(total.value), 'bg-accent-soft text-link'],
                        ['Read successfully', total.value ? `${rate.value}%` : '–', 'bg-brand2/15 text-brand2'],
                        ['Average time', done.value.length ? `${avg.value.toFixed(1)} s` : '–', 'bg-accent-soft text-link'],
                    ].map(([l, v, chip]) => (
                        <div key={l} class={`${card} flex items-center gap-4 p-6`}>
                            <span class={`grid size-12 shrink-0 place-items-center rounded-xl ${chip}`} aria-hidden="true">
                                <span class="size-3 rounded-full bg-current" />
                            </span>
                            <div>
                                <p class="text-sm text-muted">{l}</p>
                                <p class="font-head text-2xl font-bold">{v}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* tools */}
                <section>
                    <h2 class="font-head text-2xl font-bold">Scan a document</h2>
                    <ul class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {TOOLS.map((t, i) => (
                            <li key={t.to}>
                                <RouterLink to={t.to} class={`${card} group block h-full p-6 transition hover:-translate-y-1 hover:border-link hover:shadow-md`}>
                                    <span class="grid size-11 place-items-center rounded-xl bg-accent-soft font-head text-lg font-bold text-link">{i + 1}</span>
                                    <span class="mt-5 block font-khmer text-xl font-bold" lang="km">{t.km}</span>
                                    <span class="mt-0.5 block font-medium text-link">{t.en}</span>
                                    <span class="mt-3 block text-muted">{t.desc}</span>
                                    <span class="mt-5 inline-block text-sm font-semibold text-link transition group-hover:translate-x-1">Open →</span>
                                </RouterLink>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* history */}
                <section>
                    <div class="flex items-baseline justify-between gap-4">
                        <h2 class="font-head text-2xl font-bold">History</h2>
                        {total.value > 0 && <button type="button" onClick={clearHistory} class={linkBtn}>Clear history</button>}
                    </div>
                    <div class={`${card} mt-5 overflow-hidden`}>
                        {total.value === 0 ? (
                            <p class="p-6 text-muted">Finished scans will be listed here.</p>
                        ) : (
                            <ul class="divide-y divide-line">
                                {history.value.map((h) => (
                                    <li key={h.id} class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-6 py-4 sm:grid-cols-[9rem_1fr_12rem_auto] sm:items-baseline">
                                        <span class="flex items-center gap-2 font-medium">
                                            <span class={`size-2.5 rounded-full ${h.ok ? 'bg-ok' : 'bg-bad'}`} />
                                            {h.endpoint === 'id-card' ? 'ID card' : 'Passport'}
                                        </span>
                                        <span class="order-last col-span-2 truncate text-muted sm:order-none sm:col-span-1">{h.file}</span>
                                        <span class={h.ok ? '' : 'text-bad'}>{h.ok ? `${h.lines} lines in ${h.seconds.toFixed(1)} s` : h.error}</span>
                                        <time class="text-right text-sm text-muted">{new Date(h.at).toLocaleDateString()}</time>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>
            </div>
        );
    },
});
