export function parseNumber(promptText: string) : number {
    const raw = prompt(promptText);
    if (raw === null) return NaN;
    const num = Number(raw);
    if (!Number.isFinite(num)) return NaN;
    return num;
}

export function confirmPrompt(promptText: string) : boolean {
    const raw = prompt(promptText);
    if (!raw) return false;
    const cleaned = raw.trim().toLowerCase();
    return cleaned === 'y' || cleaned === 'yes';
}
