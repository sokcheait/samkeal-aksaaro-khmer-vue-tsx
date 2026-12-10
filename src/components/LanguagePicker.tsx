import { defineComponent, onBeforeUnmount, ref, watch, type PropType } from 'vue';
import { LANGS, t, type LangId } from '../lib/i18n';

const Flag = (props: { code: string }) => <span class={`fi fi-${props.code}`} aria-hidden="true" />;

/** Language dropdown with flags. Used in the Home header and in the top bar. */
export default defineComponent({
    name: 'LanguagePicker',
    props: { value: { type: String as PropType<LangId>, required: true } },
    emits: { change: (_l: LangId) => true },
    setup(props, { emit }) {
        const open = ref(false);
        const box = ref<HTMLDivElement | null>(null);
        const trigger = ref<HTMLButtonElement | null>(null);

        // close on an outside click or Escape
        const onDown = (e: PointerEvent) => { if (box.value && !box.value.contains(e.target as Node)) open.value = false; };
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            open.value = false;
            trigger.value?.focus();
        };
        const unlisten = () => {
            document.removeEventListener('pointerdown', onDown);
            document.removeEventListener('keydown', onKey);
        };
        watch(open, (isOpen) => {
            unlisten();
            if (!isOpen) return;
            document.addEventListener('pointerdown', onDown);
            document.addEventListener('keydown', onKey);
        });
        onBeforeUnmount(unlisten);

        return () => {
            const current = LANGS.find((l) => l.id === props.value) ?? LANGS[0];
            return (
                <div ref={box} class="relative shrink-0">
                    <button ref={trigger} type="button" aria-haspopup="listbox" aria-expanded={open.value} aria-label={t('lang.label')}
                            onClick={() => (open.value = !open.value)}
                            class="flex items-center gap-2 rounded-lg border border-line bg-page px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-panel focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30">
                        <Flag code={current.flag} />
                        <span class="font-khmer">{current.label}</span>
                        <svg viewBox="0 0 24 24" class={`size-3.5 text-muted transition-transform ${open.value ? 'rotate-180' : ''}`} fill="none"
                             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="m7 10 5 5 5-5" />
                        </svg>
                    </button>

                    {open.value && (
                        <div role="listbox" aria-label={t('lang.label')}
                             class="absolute right-0 top-full z-50 mt-2 w-44 space-y-1 overflow-hidden rounded-xl border border-line bg-panel p-1.5 shadow-lg">
                            {LANGS.map((l) => {
                                const active = l.id === props.value;
                                return (
                                    <button key={l.id} type="button" role="option" aria-selected={active} lang={l.id}
                                            onClick={() => { emit('change', l.id); open.value = false; }}
                                            class={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                                active ? 'bg-accent-soft font-semibold text-link' : 'text-ink hover:bg-page'}`}>
                                        <Flag code={l.flag} />
                                        <span class="flex-1 text-left font-khmer">{l.label}</span>
                                        {active && (
                                            <svg viewBox="0 0 24 24" class="size-4 text-link" fill="none" stroke="currentColor" stroke-width="2"
                                                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                                <path d="m5 12 4 4L19 6" />
                                            </svg>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            );
        };
    },
});