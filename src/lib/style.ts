import { ref } from 'vue';

export const STYLES = [
    { id: 'paper', label: 'Paper' }, { id: 'lacquer', label: 'Lacquer' }, { id: 'mekong', label: 'Mekong' },
    { id: 'lotus', label: 'Lotus' }, { id: 'slate', label: 'Slate' },
] as const;
export type StyleId = (typeof STYLES)[number]['id'];

const KEY = 'ocr_style';
const isStyle = (v: unknown): v is StyleId => STYLES.some((s) => s.id === v);
function load(): StyleId {
    try { const v = localStorage.getItem(KEY); return isStyle(v) ? v : 'paper'; } catch { return 'paper'; }
}

export const style = ref<StyleId>(load());
document.documentElement.dataset.style = style.value;

export function setStyle(next: StyleId) {
    style.value = next;
    document.documentElement.dataset.style = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
}
