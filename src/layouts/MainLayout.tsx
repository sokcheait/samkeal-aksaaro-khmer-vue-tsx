import { defineComponent } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import Logo from '../components/Logo';
import StylePicker from '../components/StylePicker';
import UserMenu from '../components/UserMenu';
import LanguagePicker from '../components/LanguagePicker';
import { lang, placeName, setLang, t } from '../lib/i18n';
import { PLACES } from '../lib/nav';
import { setStyle, style } from '../lib/style';

// Medix-style shell: navigation on the left, content on the right
export default defineComponent({
    name: 'MainLayout',
    setup() {
        const route = useRoute();

        return () => (
            <div class="min-h-dvh bg-page lg:grid lg:grid-cols-[16.5rem_1fr]">
                {/* left: navigation */}
                <aside class="border-b border-line bg-panel lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-b-0 lg:border-r">
                    <div class="flex items-center justify-between gap-3 px-5 py-4 lg:py-6">
                        <RouterLink to="/dashboard" class="flex items-center gap-3">
                            <Logo /><span class="whitespace-nowrap font-head text-lg font-bold">Khmer OCR</span>
                        </RouterLink>
                        {/* small screens: the pickers sit next to the logo */}
                        <div class="flex items-center gap-2 lg:hidden">
                            <LanguagePicker value={lang.value} onChange={setLang} />
                            <UserMenu />
                        </div>
                    </div>

                    <nav aria-label="Main" class="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0">
                        {PLACES.map((p) => {
                            const active = route.path === p.to;
                            const other = lang.value === 'km' ? p.en : p.km;
                            return (
                                <RouterLink key={p.to} to={p.to} aria-current={active ? 'page' : undefined}
                                    class={`relative shrink-0 rounded-xl px-4 py-2.5 transition lg:py-3 ${
                                        active ? 'bg-accent-soft font-semibold text-link' : 'text-muted hover:bg-accent-soft hover:text-link'}`}>
                                    {active && <span class="absolute inset-y-2 left-0 hidden w-1 rounded-full bg-accent lg:block" aria-hidden="true" />}
                                    <span class="block text-sm">{placeName(p)}</span>
                                    <span class={`block text-xs opacity-70 max-lg:hidden ${lang.value === 'en' ? 'font-khmer' : ''}`} lang={lang.value === 'km' ? 'en' : 'km'}>{other}</span>
                                </RouterLink>
                            );
                        })}
                    </nav>

                    <p class="hidden px-6 py-5 text-xs leading-5 text-muted lg:block">{t('shell.footer')}</p>
                </aside>

                {/* right: top bar + content */}
                <div class="min-w-0">
                    <header class="sticky top-0 z-20 hidden items-center justify-end gap-3 border-b border-line bg-panel/90 px-8 py-3 backdrop-blur lg:flex">
                        <LanguagePicker value={lang.value} onChange={setLang} />
                        <StylePicker value={style.value} onChange={setStyle} />
                        <UserMenu />
                    </header>

                    <main class="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12"><RouterView key={route.path} /></main>

                    <footer class="px-5 pb-8 text-sm text-muted sm:px-8 lg:hidden">{t('shell.footer')}</footer>
                </div>
            </div>
        );
    },
});