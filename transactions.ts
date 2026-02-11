export function logTransactionSync(entry: string) {
    const line = `[${new Date().toISOString()}] ${entry}\n`;
    try {
        Deno.writeTextFileSync("transactions.log", line, { append: true });
    } catch (e) {
        console.error("Failed to write transaction log:", e);
    }
}
