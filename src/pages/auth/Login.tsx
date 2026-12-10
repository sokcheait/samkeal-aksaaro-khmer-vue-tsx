import { defineComponent, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import AuthLayout from '../../layouts/AuthLayout';
import Spinner from '../../components/Spinner';
import { login } from '../../lib/auth';
import { input, label, primaryBtn } from '../../lib/ui';

export default defineComponent({
    name: 'Login',
    setup() {
        const router = useRouter();
        const route = useRoute();
        const email = ref(''); const password = ref(''); const remember = ref(false);
        const show = ref(false); const busy = ref(false); const error = ref('');

        async function submit(e: Event) {
            e.preventDefault();
            if (busy.value) return;
            if (!email.value.trim() || !password.value) { error.value = 'Enter your email and password.'; return; }
            busy.value = true; error.value = '';
            try {
                await login(email.value, password.value, remember.value);
                const next = String(route.query.next ?? '');
                router.replace(next.startsWith('/') ? next : '/dashboard');
            } catch (err) {
                error.value = err instanceof Error ? err.message : 'Login failed.';
                password.value = '';
            } finally { busy.value = false; }
        }

        return () => (
            <AuthLayout title="Sign in" subtitle="Welcome back. Sign in to scan documents.">
                <form onSubmit={submit} class="space-y-4" novalidate>
                    <div class="space-y-1.5">
                        <label class={label} for="email">Email</label>
                        <input id="email" type="email" autocomplete="email" class={input} value={email.value}
                               onInput={(e) => (email.value = (e.target as HTMLInputElement).value)} />
                    </div>
                    <div class="space-y-1.5">
                        <label class={label} for="password">Password</label>
                        <div class="relative">
                            <input id="password" type={show.value ? 'text' : 'password'} autocomplete="current-password"
                                   class={`${input} pr-16`} value={password.value}
                                   onInput={(e) => (password.value = (e.target as HTMLInputElement).value)} />
                            <button type="button" onClick={() => (show.value = !show.value)}
                                    class="absolute inset-y-0 right-3 text-xs font-medium text-muted hover:text-ink">
                                {show.value ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>
                    <label class="flex items-center gap-2 text-sm text-muted">
                        <input type="checkbox" checked={remember.value}
                               onChange={(e) => (remember.value = (e.target as HTMLInputElement).checked)} />
                        Stay signed in
                    </label>
                    {error.value && <p role="alert" class="rounded-xl bg-bad-soft px-4 py-2.5 text-sm text-bad">{error.value}</p>}
                    <button type="submit" disabled={busy.value} class={`${primaryBtn} flex w-full items-center justify-center gap-2`}>
                        {busy.value && <Spinner />} Sign in
                    </button>
                    <p class="text-center text-sm text-muted">
                        No account? <RouterLink to="/sign-up" class="font-medium text-link underline underline-offset-4">Create one</RouterLink>
                    </p>
                </form>
            </AuthLayout>
        );
    },
});
