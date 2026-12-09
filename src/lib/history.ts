import { ref } from 'vue';
import type { HistoryItem } from '../types';

const KEY = 'ocr_history';
const MAX = 50;
function load(): HistoryItem[] {
    try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; }
}
export const history = ref<HistoryItem[]>(load());

function save() { try { localStorage.setItem(KEY, JSON.stringify(history.value)); } catch { /* ignore */ } }
export function addHistory(item: Omit<HistoryItem, 'id' | 'at'>) {
    history.value = [{ ...item, id: crypto.randomUUID(), at: Date.now() }, ...history.value].slice(0, MAX);
    save();
}
export function clearHistory() { history.value = []; save(); }
