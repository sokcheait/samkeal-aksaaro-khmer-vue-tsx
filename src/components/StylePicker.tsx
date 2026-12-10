import { defineComponent, onBeforeUnmount, ref, watch, type PropType } from 'vue';
import { STYLES, type StyleId } from '../lib/style';

// palette icon (inline, no icon library in this project)
const PaletteIcon = () => (
    <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 11c0-4.4-4-8-9-8Z" />
        <circle cx="7.5" cy="11" r="1" fill="currentColor" />
        <circle cx="10.5" cy="7" r="1" fill="currentColor" />
        <circle cx="15" cy="7.5" r="1" fill="currentColor" />
    </svg>
);

export default defineComponent({
    name: 'StylePicker',
    props: { value: { type: String as PropType<StyleId>, required: true } },
    emits: { change: (_s: StyleId) => true },
    setup(props, { emit }) {
        const open = ref(false);
        const box = ref<HTMLDivElement | null>(null);

        // close on outside click or Escape
        const onDown = (e: PointerEvent) => { if (box.value && !box.value.contains(e.target as Node)) open.value = false; };
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false; };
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

        return () => (
            <div ref={box} class="relative">
                <button type="button" aria-label="Change style" aria-expanded={open.value} title="Style"
                        onClick={() => (open.value = !open.value)}
                        class="grid size-9 place-items-center rounded-lg border border-line bg-panel text-muted transition-colors hover:border-accent hover:text-link focus-visible:outline-2 focus-visible:outline-accent">
                    <PaletteIcon />
                </button>

                {open.value && (
                    <div role="listbox" aria-label="Style"
                         class="absolute right-0 z-30 mt-2 w-67.5 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-panel p-3 shadow-lg">
                        <p class="mb-2 px-1 font-code text-[10px] font-bold uppercase tracking-widest text-muted">Style</p>
                        <div class="grid grid-cols-3 gap-2">
                            {STYLES.map((s) => (
                                <button key={s.id} type="button" role="option" aria-selected={s.id === props.value}
                                        onClick={() => { emit('change', s.id); open.value = false; }}
                                        class="rounded-xl border border-line p-1.5 text-center text-[11px] font-medium text-muted transition-colors hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-accent aria-selected:border-accent aria-selected:bg-accent-soft aria-selected:text-link">
                                    <span class="relative mb-1 block h-9 overflow-hidden rounded-lg border border-line" style={{ background: s.sw[0] }}>
                                        <span class="absolute inset-x-1.5 top-1.5 h-3 rounded" style={{ background: s.sw[1] }} />
                                        <span class="absolute bottom-1.5 left-1.5 h-2 w-7 rounded-full" style={{ background: s.sw[2] }} />
                                    </span>
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    },
});