import { RouterLink } from 'vue-router';
import Logo from '../../components/Logo';
import { t } from '../../lib/i18n';
import { NAV } from './shared';

export default function Footer() {
    return (
        <footer class="border-t border-line bg-panel">
            <div class="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <div class="flex items-center gap-3"><Logo /><span class="font-head text-lg font-bold">Khmer OCR</span></div>
                    <p class="mt-4 max-w-xs text-sm leading-6 text-muted">{t('hero.text')}</p>
                </div>
                <div>
                    <p class="text-sm font-semibold">{t('foot.product')}</p>
                    <ul class="mt-4 space-y-2 text-sm text-muted">
                        {NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} class="transition hover:text-link">{t(l)}</a></li>)}
                    </ul>
                </div>
                <div>
                    <p class="text-sm font-semibold">{t('foot.account')}</p>
                    <ul class="mt-4 space-y-2 text-sm text-muted">
                        <li><RouterLink to="/sign-in" class="transition hover:text-link">{t('nav.signIn')}</RouterLink></li>
                        <li><RouterLink to="/sign-up" class="transition hover:text-link">{t('nav.signUp')}</RouterLink></li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-line">
                <p class="mx-auto max-w-6xl px-5 py-5 text-sm text-muted sm:px-8">© {new Date().getFullYear()} Khmer OCR. {t('foot.rights')}</p>
            </div>
        </footer>
    );
}