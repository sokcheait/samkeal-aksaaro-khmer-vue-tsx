import { defineComponent, ref } from 'vue';
import { RouterLink } from 'vue-router';
import Logo from '../../components/Logo';
import LanguagePicker from '../../components/LanguagePicker';
import StylePicker from '../../components/StylePicker';
import { lang, setLang, t } from '../../lib/i18n';
import { setStyle, style } from '../../lib/style';
import { ghostBtn, primaryBtn } from '../../lib/ui';
import { Icon, NAV } from './shared';

/** Sticky top bar. `spy` is the id of the section on screen. */
export default defineComponent({
    name: 'HomeHeader',
    props: { spy: { type: String, default: '' } },
    setup(props) {
        const menu = ref(false);
        return () => (
            <header class="sticky top-0 z-30 border-b border-line bg-panel/90 backdrop-blur">
                <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
                    <a href="#top" class="flex items-center gap-3">
                        <Logo />
                        <span class="whitespace-nowrap font-head text-lg font-bold">Khmer OCR</span>
                    </a>
                    <nav class="hidden items-center gap-1 lg:flex" aria-label="Sections">
                        {NAV.map(([l, id]) => (
                            <a key={id} href={`#${id}`} aria-current={props.spy === id ? 'true' : undefined}
                               class={`rounded-full px-4 py-2 text-sm font-medium transition ${
                                   props.spy === id ? 'bg-accent-soft text-link' : 'text-muted hover:bg-accent-soft hover:text-link'}`}>{t(l)}</a>
                        ))}
                    </nav>
                    <div class="flex items-center gap-2 whitespace-nowrap sm:gap-3">
                        <LanguagePicker value={lang.value} onChange={setLang} />
                        <span class="hidden sm:block"><StylePicker value={style.value} onChange={setStyle} /></span>
                        <RouterLink to="/sign-in" class="hidden text-sm font-medium text-muted transition hover:text-link sm:block">{t('nav.signIn')}</RouterLink>
                        <RouterLink to="/sign-up" class={`${primaryBtn} hidden !px-4 !py-2 text-sm sm:block`}>{t('nav.signUp')}</RouterLink>
                        <button type="button" aria-label={t('nav.menu')} aria-expanded={menu.value} onClick={() => (menu.value = !menu.value)}
                                class="grid size-9 place-items-center rounded-lg border border-line bg-panel text-ink lg:hidden">
                            <Icon d={menu.value ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} class="size-5" />
                        </button>
                    </div>
                </div>
                {menu.value && (
                    <div class="border-t border-line bg-panel px-5 py-4 lg:hidden">
                        <nav class="grid gap-1" aria-label="Sections">
                            {NAV.map(([l, id]) => (
                                <a key={id} href={`#${id}`} onClick={() => (menu.value = false)}
                                   class="rounded-xl px-4 py-2.5 font-medium text-ink hover:bg-accent-soft hover:text-link">{t(l)}</a>
                            ))}
                        </nav>
                        <div class="mt-3 flex gap-3 border-t border-line pt-4">
                            <RouterLink to="/sign-in" class={`${ghostBtn} flex-1 text-center text-sm`}>{t('nav.signIn')}</RouterLink>
                            <RouterLink to="/sign-up" class={`${primaryBtn} flex-1 text-center text-sm`}>{t('nav.signUp')}</RouterLink>
                        </div>
                    </div>
                )}
            </header>
        );
    },
});