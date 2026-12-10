import { defineComponent, onBeforeUnmount, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { logout, session } from '../lib/auth';

// "Sok Sophea" -> "SS"; works for Khmer too because it splits by code point
function initials(name?: string) {
    const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    const first = [...parts[0]][0] ?? '';
    const last = parts.length > 1 ? [...parts[parts.length - 1]][0] ?? '' : '';
    return (first + last).toUpperCase();
}

const Chevron = (props: { open: boolean }) => (
    <svg viewBox="0 0 24 24" class={`size-4 text-muted transition-transform ${props.open ? 'rotate-180' : ''}`} fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

const itemClass = 'flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent';

export default defineComponent({
    name: 'UserMenu',
    setup() {
        const open = ref(false);
        const box = ref<HTMLDivElement | null>(null);
        const trigger = ref<HTMLButtonElement | null>(null);

        // close on outside click or Escape (Escape returns focus to the button)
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
            const user = session.value?.user;
            return (
                <div ref={box} class="relative">
                    <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open.value} aria-label="Account menu"
                            onClick={() => (open.value = !open.value)}
                            class="flex items-center gap-2 rounded-full border border-line bg-panel py-1 pl-1 pr-3 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">
                        <span class="grid size-8 place-items-center rounded-full bg-accent text-xs font-bold text-accent-on">{initials(user?.name)}</span>
                        <span class="hidden max-w-[8rem] truncate text-sm font-medium sm:block">{user?.name}</span>
                        <Chevron open={open.value} />
                    </button>

                    {open.value && (
                        <div role="menu" aria-label="Account"
                             class="absolute right-0 z-30 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-panel p-2 shadow-lg">
                            <div class="flex items-center gap-3 px-3 py-3">
                                <span class="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accent-on">{initials(user?.name)}</span>
                                <div class="min-w-0">
                                    <p class="truncate font-semibold">{user?.name}</p>
                                    {user?.email && <p class="truncate text-sm text-muted">{user.email}</p>}
                                </div>
                            </div>
                            <div class="my-1 border-t border-line" />
                            <RouterLink to="/dashboard" role="menuitem" onClick={() => (open.value = false)}
                                        class={`${itemClass} text-ink hover:bg-accent-soft hover:text-link`}>
                                Dashboard
                            </RouterLink>
                            <button type="button" role="menuitem" onClick={() => { open.value = false; logout(); }}
                                    class={`${itemClass} text-bad hover:bg-bad-soft`}>
                                Sign out
                            </button>
                        </div>
                    )}
                </div>
            );
        };
    },
});