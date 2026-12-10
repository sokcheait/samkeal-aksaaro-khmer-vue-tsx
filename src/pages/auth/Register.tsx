import { defineComponent, reactive, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import AuthLayout from '../../layouts/AuthLayout';
import Spinner from '../../components/Spinner';
import { register } from '../../lib/auth';
import { input, label, primaryBtn } from '../../lib/ui';

export default defineComponent({
    name: 'Register',
    setup() {
        const router = useRouter();
        const f = reactive({ name: '', email: '', password: '', confirm: '' });
        const busy = ref(false); const error = ref('');

        const field = (key: keyof typeof f, text: string, type = 'text', auto = '') => (
            <div class="space-y-1.5">
                <label class={label} for={key}>{text}</label>
                <input id={key} type={type} autocomplete={auto} class={input} value={f[key]}
                       onInput={(e) => (f[key] = (e.target as HTMLInputElement).value)} />
            </div>
        );

        async function submit(e: Event) {
            e.preventDefault();
            if (busy.value) return;
            if (!f.name.trim() || !f.email.trim() || !f.password) { error.value = 'Fill in every field.'; return; }
            if (f.password.length < 8) { error.value = 'Password must be at least 8 characters.'; return; }
            if (f.password !== f.confirm) { error.value = 'Passwords do not match.'; return; }
            busy.value = true; error.value = '';
            try {
                await register({ name: f.name, email: f.email, password: f.password });
                router.replace('/dashboard');
            } catch (err) {
                error.value = err instanceof Error ? err.message : 'Registration failed.';
            } finally { busy.value = false; }
        }

        return () => (
            <AuthLayout title="Create account" subtitle="Upload an image and get the text back quickly.">
                <form onSubmit={submit} class="space-y-4" novalidate>
                    {field('name', 'Name', 'text', 'name')}
                    {field('email', 'Email', 'email', 'email')}
                    {field('password', 'Password', 'password', 'new-password')}
                    {field('confirm', 'Confirm password', 'password', 'new-password')}
                    {error.value && <p role="alert" class="rounded-xl bg-bad-soft px-4 py-2.5 text-sm text-bad">{error.value}</p>}
                    <button type="submit" disabled={busy.value} class={`${primaryBtn} flex w-full items-center justify-center gap-2`}>
                        {busy.value && <Spinner />} Create account
                    </button>
                    <p class="text-center text-sm text-muted">
                        Already registered? <RouterLink to="/sign-in" class="font-medium text-link underline underline-offset-4">Sign in</RouterLink>
                    </p>
                </form>
            </AuthLayout>
        );
    },
});
