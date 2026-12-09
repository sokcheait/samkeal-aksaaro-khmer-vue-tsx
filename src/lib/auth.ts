import { ref } from 'vue';
import { API, OFFLINE, errorMessage, readJson } from './http';

export interface AuthUser { id: number | null; name: string; email: string | null; role: 'user' | 'admin' }
interface Session { accessToken: string; refreshToken: string; expiresAt: number; user: AuthUser }

const KEY = 'ocr_session';
const SKEW = 30_000; // refresh 30 s before the access token expires
const stores = [() => sessionStorage, () => localStorage];
const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };
const EXPIRED = 'Your session has expired. Please sign in again.';

// ---------- storage ("stay signed in" = localStorage, otherwise sessionStorage) ----------
function read(): Session | null {
    for (const get of stores) {
        try {
            const raw = get().getItem(KEY);
            if (!raw) continue;
            const s = JSON.parse(raw) as Session;
            if (s.accessToken && s.refreshToken) return s;
            get().removeItem(KEY);
        } catch { /* blocked or damaged storage: signed out */ }
    }
    return null;
}
const isRemembered = () => { try { return localStorage.getItem(KEY) !== null; } catch { return false; } };
function write(s: Session | null, remember: boolean) {
    for (const get of stores) { try { get().removeItem(KEY); } catch { /* ignore */ } }
    if (!s) return;
    try { (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s)); } catch { /* memory only */ }
}

const toUser = (j: any): AuthUser => ({ id: j.id ?? null, name: j.name, email: j.email ?? null, role: j.role });
function toSession(j: any): Session {
    if (!j?.access_token || !j?.refresh_token || !j?.user) throw new Error('Invalid response from server.');
    return {
        accessToken: j.access_token, refreshToken: j.refresh_token,
        expiresAt: Date.now() + Number(j.expires_in) * 1000, user: toUser(j.user),
    };
}

// ---------- shared state (one copy for the whole app) ----------
export const session = ref<Session | null>(read());
export const checking = ref(session.value !== null);
let refreshing: Promise<Session | null> | null = null;

function apply(next: Session | null, remember?: boolean) {
    const keep = remember ?? isRemembered();
    session.value = next;
    write(next, keep);
}
const clearLocal = () => apply(null);

/** One refresh at a time: a reused refresh token is treated as theft by the server. */
function refresh(): Promise<Session | null> {
    if (refreshing) return refreshing;
    const run = async (): Promise<Session | null> => {
        const stored = read();
        const mine = session.value;
        const current = stored && mine && stored.user.id === mine.user.id ? stored : mine;
        if (!current) return null;

        let r: Response;
        try {
            r = await fetch(`${API}/api/auth/refresh`, {
                method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ refresh_token: current.refreshToken }),
            });
        } catch { throw new Error(OFFLINE); }

        if (r.status === 401) { clearLocal(); return null; }
        const j = await readJson(r);
        if (!r.ok) throw new Error(errorMessage(j, `Session refresh failed (HTTP ${r.status}).`));
        const next: Session = {
            accessToken: j.access_token, refreshToken: j.refresh_token,
            expiresAt: Date.now() + Number(j.expires_in) * 1000, user: current.user,
        };
        apply(next);
        return next;
    };
    const p = run().finally(() => { refreshing = null; });
    refreshing = p;
    return p;
}

/** fetch() for protected routes: adds the Bearer token, refreshes it when needed, retries once after a 401. */
export async function authFetch(path: string, init: RequestInit = {}): Promise<Response> {
    let s = session.value;
    if (!s) throw new Error('You are signed out.');
    if (s.expiresAt - Date.now() < SKEW) {
        s = await refresh();
        if (!s) throw new Error(EXPIRED);
    }
    const send = async (token: string) => {
        const headers = new Headers(init.headers);
        headers.set('Authorization', `Bearer ${token}`);
        if (!headers.has('Accept')) headers.set('Accept', 'application/json');
        try { return await fetch(`${API}${path}`, { ...init, headers }); } catch (e) {
            if (init.signal?.aborted) throw e;
            throw new Error(OFFLINE);
        }
    };
    let r = await send(s.accessToken);
    if (r.status === 401) {
        const latest = session.value;
        const next = latest && latest.accessToken !== s.accessToken ? latest : await refresh();
        if (!next) throw new Error(EXPIRED);
        r = await send(next.accessToken);
    }
    return r;
}

export async function login(email: string, password: string, remember: boolean) {
    let r: Response;
    try {
        r = await fetch(`${API}/api/auth/login`, {
            method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ email: email.trim(), password }),
        });
    } catch { throw new Error(OFFLINE); }
    const j = await readJson(r);
    if (!r.ok) throw new Error(errorMessage(j, `Login failed (HTTP ${r.status}).`));
    apply(toSession(j), remember);
}

export async function register(data: { name: string; email: string; password: string }) {
    let r: Response;
    try {
        r = await fetch(`${API}/api/auth/register`, {
            method: 'POST', headers: JSON_HEADERS,
            body: JSON.stringify({ name: data.name.trim(), email: data.email.trim(), password: data.password }),
        });
    } catch { throw new Error(OFFLINE); }
    const j = await readJson(r);
    if (!r.ok) throw new Error(errorMessage(j, `Registration failed (HTTP ${r.status}).`));
    apply(toSession(j), false);
}

export function logout() {
    const s = session.value;
    if (s) {
        fetch(`${API}/api/auth/logout`, {
            method: 'POST', headers: JSON_HEADERS, body: JSON.stringify({ refresh_token: s.refreshToken }),
        }).catch(() => { /* offline: the token expires on its own */ });
    }
    clearLocal();
}

/** A saved session may be stale (user disabled, secret changed): ask the server once at start-up. */
export async function validateSession() {
    if (!session.value) { checking.value = false; return; }
    try {
        const r = await authFetch('/api/users/me');
        if (r.status === 401 || r.status === 403) clearLocal();
        else if (r.ok) {
            const j = await readJson(r);
            if (session.value) apply({ ...session.value, user: toUser(j) });
        }
    } catch { /* server unreachable: keep the session */ }
    finally { checking.value = false; }
}
