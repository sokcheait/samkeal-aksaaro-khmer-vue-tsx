import { ref } from 'vue';

// sw = three swatch colours for the picker preview: [page, panel, accent]
export const STYLES = [
    { id: 'medix', label: 'Medix', sw: ['#F4F9FD', '#FFFFFF', '#0EA5E9'] },
    { id: 'paper', label: 'Paper', sw: ['#F1F3EE', '#FAFBF8', '#F2A71B'] },
    { id: 'lacquer', label: 'Lacquer', sw: ['#0E1514', '#151F1E', '#F2A71B'] },
    { id: 'mekong', label: 'Mekong', sw: ['#E8F1F0', '#F6FAF9', '#1F6F6B'] },
    { id: 'lotus', label: 'Lotus', sw: ['#F7EEF1', '#FDF8FA', '#C2385F'] },
    { id: 'slate', label: 'Slate', sw: ['#EDEDED', '#FAFAFA', '#161616'] },
    { id: 'quantum', label: 'Quantum', sw: ['#0B1018', '#101826', '#2DD4BF'] },
] as const;
export type StyleId = (typeof STYLES)[number]['id'];

const KEY = 'ocr_style';
const isStyle = (v: unknown): v is StyleId => STYLES.some((s) => s.id === v);
function load(): StyleId {
    try { const v = localStorage.getItem(KEY); return isStyle(v) ? v : 'medix'; } catch { return 'medix'; }
}

export const style = ref<StyleId>(load());
document.documentElement.dataset.style = style.value;

export function setStyle(next: StyleId) {
    style.value = next;
    document.documentElement.dataset.style = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
}