import { MarketItems } from "./infoMarket.ts";

type SavedItem = { id: number; quantity: number };

export function saveStateSync(money: number, items: SavedItem[]) {
    const state = {
        money,
        items,
        savedAt: new Date().toISOString()
    };
    try {
        Deno.writeTextFileSync("save_state.json", JSON.stringify(state, null, 2));
    } catch (e) {
        console.error("Failed to save state:", e);
    }
}

export function loadStateSync() : { money: number; items: SavedItem[] } | null {
    try {
        const raw = Deno.readTextFileSync("save_state.json");
        const parsed = JSON.parse(raw);
        return {
            money: Number(parsed.money) || 0,
            items: Array.isArray(parsed.items) ? parsed.items.map((i: any) => ({ id: Number(i.id), quantity: Number(i.quantity) })) : []
        }
    } catch {
        return null;
    }
}

export function restoreInventoryFromSaved(items: { id: number; quantity: number }[]) {
    const restored = items.map(i => {
        const found = MarketItems.find(m => m.id === i.id);
        return found ? { item: found, quantity: i.quantity } : null;
    }).filter(Boolean) as Array<{ item: typeof MarketItems[number]; quantity: number }>;

    return restored;
}
