import { computed, defineComponent } from 'vue';
import { RouterLink } from 'vue-router';
import { clearHistory, history } from '../lib/history';
import { session } from '../lib/auth';
import { TOOLS } from '../lib/nav';
import { linkBtn } from '../lib/ui';

export default defineComponent({
    name: 'Dashboard',
    setup() {
        const total = computed(() => history.value.length);
        const done = computed(() => history.value.filter((h) => h.ok));
        const avg = computed(() => (done.value.length ? done.value.reduce((a, h) => a + h.seconds, 0) / done.value.length : 0));

        return () => (
            <div class="space-y-14">
                <header>
                    <h1 class="font-head text-4xl font-bold tracking-tight">Hello, {session.value?.user.name}</h1>
                    <p class="mt-3 max-w-2xl text-xl leading-9">
                        {total.value === 0
                            ? 'No scans yet. Pick a document below to read your first one.'
                            : <>You have run <strong>{total.value}</strong> {total.value === 1 ? 'scan' : 'scans'} on this device.{' '}
                                <strong>{Math.round((done.value.length / total.value) * 100)}%</strong> were read successfully{done.value.length ? <>, in <strong>{avg.value.toFixed(1)} seconds</strong> on average</> : null}.</>}
                    </p>
                </header>

                <section>
                    <h2 class="font-head text-2xl font-bold">Scan a document</h2>
                    <ul class="mt-5 border-t border-line">
                        {TOOLS.map((t) => (
                            <li key={t.to} class="border-b border-line">
                                <RouterLink to={t.to} class="grid gap-1 py-5 transition hover:bg-accent-soft/50 sm:grid-cols-[16rem_1fr] sm:items-baseline sm:gap-6 sm:px-3">
                                    <span>
                                        <span class="block font-khmer text-xl font-bold" lang="km">{t.km}</span>
                                        <span class="block text-muted">{t.en}</span>
                                    </span>
                                    <span>{t.desc}</span>
                                </RouterLink>
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <div class="flex items-baseline justify-between gap-4">
                        <h2 class="font-head text-2xl font-bold">History</h2>
                        {total.value > 0 && <button type="button" onClick={clearHistory} class={linkBtn}>Clear history</button>}
                    </div>
                    {total.value === 0 ? (
                        <p class="mt-5 border-t border-line pt-5 text-muted">Finished scans will be listed here.</p>
                    ) : (
                        <ul class="mt-5 border-t border-line">
                            {history.value.map((h) => (
                                <li key={h.id} class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr_12rem_auto] sm:items-baseline">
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
                </section>
            </div>
        );
    },
});
