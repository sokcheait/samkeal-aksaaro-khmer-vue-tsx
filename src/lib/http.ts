export const API = ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/+$/, '');
export const OFFLINE = 'Cannot connect to the server. Please try again.';

/** Read a JSON answer. Anything else becomes an error that says what really came back. */
export async function readJson(r: Response) {
    if ((r.headers.get('content-type') ?? '').includes('application/json')) return r.json();
    const text = (await r.text()).trim();
    if (/^<(!doctype|html)/i.test(text)) {
        throw new Error(`The server returned a web page (HTTP ${r.status}), not the API. Check the Vite proxy or vercel.json.`);
    }
    throw new Error(`The server returned HTTP ${r.status}: ${text.slice(0, 160) || 'empty answer'}`);
}

/** FastAPI sends `detail` as a string or a list of validation errors. */
export function errorMessage(j: any, fallback: string): string {
    const d = j?.detail;
    if (typeof d === 'string') return d;
    if (Array.isArray(d) && d.length) {
        return d.map((e) => {
            const field = Array.isArray(e?.loc) ? String(e.loc[e.loc.length - 1]) : '';
            return field && field !== 'body' ? `${field}: ${e?.msg}` : String(e?.msg ?? 'Invalid value');
        }).join('; ');
    }
    return fallback;
}
