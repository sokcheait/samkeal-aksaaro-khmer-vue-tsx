import { defineComponent } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import Logo from '../components/Logo';
import { logout, session } from '../lib/auth';
import { PLACES } from '../lib/nav';
import { STYLES, setStyle, style, type StyleId } from '../lib/style';

export default defineComponent({
    name: 'MainLayout',
    setup() {
        const route = useRoute();

        return () => {
            const user = session.value?.user;
            return (
                <div class="min-h-dvh lg:grid lg:grid-cols-[16rem_1fr]">
                    <aside class="border-b border-line lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-b-0 lg:border-r">
                        <div class="flex items-center justify-between gap-3 px-5 py-4 lg:py-6">
                            <RouterLink to="/dashboard" class="flex items-center gap-3">
                                <Logo /><span class="font-head text-lg font-bold">Khmer OCR</span>
                            </RouterLink>
                            <button type="button" onClick={logout} class="text-sm font-medium text-link underline underline-offset-4 hover:no-underline lg:hidden">Sign out</button>
                        </div>

                        <nav aria-label="Main" class="flex overflow-x-auto px-3 pb-2 lg:flex-col lg:px-0 lg:pb-0">
                            {PLACES.map((p) => {
                                const active = route.path === p.to;
                                return (
                                    <RouterLink key={p.to} to={p.to} aria-current={active ? 'page' : undefined}
                                        class={`shrink-0 border-b-2 px-3 py-2.5 transition lg:border-b-0 lg:border-l-[3px] lg:px-5 lg:py-3 ${
                                            active ? 'border-accent bg-accent-soft/60 font-semibold' : 'border-transparent text-muted hover:text-ink'}`}>
                                        <span class="block">{p.en}</span>
                                        <span class="block font-khmer text-xs opacity-75 max-lg:hidden">{p.km}</span>
                                    </RouterLink>
                                );
                            })}
                        </nav>

                        <div class="mt-auto hidden space-y-4 border-t border-line px-5 py-5 lg:block">
                            <label class="flex items-center justify-between gap-3 text-sm text-muted">
                                Style
                                <select aria-label="Style" value={style.value}
                                        onChange={(e) => setStyle((e.target as HTMLSelectElement).value as StyleId)}
                                        class="rounded-md border border-line bg-panel px-2 py-1 text-ink">
                                    {STYLES.map((s) => <option key={s.id} value={s.id} selected={s.id === style.value}>{s.label}</option>)}
                                </select>
                            </label>
                            <div>
                                <p class="truncate font-medium">{user?.name}</p>
                                {user?.email && <p class="truncate text-sm text-muted">{user.email}</p>}
                                <button type="button" onClick={logout} class="mt-2 text-sm font-medium text-link underline underline-offset-4 hover:no-underline">Sign out</button>
                            </div>
                        </div>
                    </aside>

                    <div class="min-w-0">
                        <main class="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12"><RouterView key={route.path} /></main>
                        <footer class="px-8 pb-8 text-sm text-muted">The first request after a pause can take longer while the models load.</footer>
                    </div>
                </div>
            );
        };
    },
});
