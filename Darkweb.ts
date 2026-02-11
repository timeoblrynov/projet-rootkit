import { MarketItems } from "./infoMarket.ts";
import Inventory from "./Inventory.ts";
import Money from './moneyManagement.ts';
import Objects from "./Object.ts";
import { parseNumber, confirmPrompt } from "./input.ts";
import { saveStateSync } from "./storage.ts";
import { logTransactionSync } from "./transactions.ts";

export default class DarkWeb {
    private inventory: Inventory
    private money: Money

    constructor(inventory: Inventory, money: Money) {
        this.inventory = inventory
        this.money = money
    }

    private randomItem(maxItem: number) {
        const finalItems: Objects[] = []

        while (finalItems.length < maxItem) {
            const randomIndex = Math.floor(Math.random() * MarketItems.length)
            const item = MarketItems[randomIndex];

            if (!finalItems.includes(item)) finalItems.push(item);
        }
        return finalItems
    }

    buy() {
        while (true) {
            const itemShop = this.randomItem(3)
            console.log("\n=== Welcome to the Dark Web - Available Items ===\n");

            console.log("[ 0 ] | Back");
            itemShop.forEach((item, index) => {
                const stockLabel = (typeof item.stock === 'number' && item.stock >= 0) ? item.stock : '∞'
                const rarityLabel = item.rarity ? `(${item.rarity})` : ''
                const soldOut = (typeof item.stock === 'number' && item.stock === 0) ? ' - SOLD OUT' : ''
                console.log(`[ ${index + 1} ] | ${item.name} — ${item.price} btc — stock: ${stockLabel} ${rarityLabel}${soldOut}`)
            })

            const userInput = parseNumber("Enter the item number to buy (0 to go back): ")
            if (userInput === 0) break;

            const itemIndex = userInput - 1
            const item = itemShop[itemIndex];

            if (!item) { console.log("Invalid choice!"); continue };

            const qtyInput = parseNumber(`How many '${item.name}' would you like to buy? `)
            if (!Number.isFinite(qtyInput) || qtyInput <= 0) { console.log("Invalid quantity!"); continue }
            if (typeof item.stock === 'number' && item.stock >= 0 && qtyInput > item.stock) { console.log("Not enough stock available!"); continue }

            const totalPrice = item.price * qtyInput
            console.log(`Total price: ${totalPrice} btc for ${qtyInput} x ${item.name}`)
            const confirm = confirmPrompt("Confirm purchase? (y/n): ")
            if (!confirm) { console.log("Purchase cancelled."); continue }

            const paid = this.money.updateMoney("-", totalPrice)

            if (!paid) { console.log("You don't have enough bitcoins!"); continue; }

            // update stock and dynamic price upwards
            if (typeof item.stock === 'number' && item.stock >= 0) {
                item.stock = Math.max(0, item.stock - qtyInput);
            }
            const vol = item.volatility ?? 0.05
            const upFactor = 1 + (Math.random() * vol)
            item.price = Math.max(1, Math.round(item.price * upFactor));

            this.inventory.updateItem("+", item, qtyInput);

            console.log(`\n--- RECEIPT ---\nItem: ${item.name}\nQuantity: ${qtyInput}\nTotal: ${totalPrice} btc\nNew price: ${item.price} btc\n----------------\n`);
            // persist and log
            try {
                saveStateSync(this.money.currentMoney, this.inventory.items.map(i => ({ id: i.item.id, quantity: i.quantity })) )
                logTransactionSync(`BUY ${item.id} ${item.name} x${qtyInput} for ${totalPrice}btc`)
            } catch (e) {
                console.error("Failed to persist after purchase:", e);
            }
        }
    }

    sell() {
        while (true) {
            if (this.inventory.items.length === 0) {
                console.log("You have no items to sell!");
                break;
            }
            console.log("\n=== Items Available to Sell ===\n");
            this.inventory.items.forEach((invItem, index) => {
                console.log(`[ ${index + 1} ] | ${invItem.item.name} — ${invItem.item.price} btc x ${invItem.quantity}`);
            });
            console.log(`[ 0 ] | Back`);

            const userInput = parseNumber("Enter the item number to sell (0 to go back): ");
            if (userInput === 0) break;

            const itemIndex = userInput - 1;
            const invItem = this.inventory.items[itemIndex];
            if (!invItem) { console.log("Invalid choice!"); continue; }

            const qtyInput = parseNumber(`How many '${invItem.item.name}' would you like to sell? (You have: ${invItem.quantity}) `)
            if (!Number.isFinite(qtyInput) || qtyInput <= 0) { console.log("Invalid quantity!"); continue }
            if (qtyInput > invItem.quantity) { console.log("You don't have that many items!"); continue }

            const totalGain = invItem.item.price * qtyInput
            const confirm = confirmPrompt(`Sell ${qtyInput} x ${invItem.item.name} for ${totalGain} btc? (y/n): `)
            if (!confirm) { console.log("Sale cancelled."); continue }

            this.inventory.updateItem("-", invItem.item, qtyInput);
            this.money.updateMoney("+", totalGain);

            // update stock and dynamic price downwards
            if (typeof invItem.item.stock === 'number' && invItem.item.stock >= 0) {
                invItem.item.stock = invItem.item.stock + qtyInput;
            }
            const volS = invItem.item.volatility ?? 0.05
            const downFactor = Math.max(0.5, 1 - (Math.random() * volS))
            invItem.item.price = Math.max(1, Math.round(invItem.item.price * downFactor));

            console.log(`\n--- RECEIPT ---\nItem: ${invItem.item.name}\nQuantity: ${qtyInput}\nGained: ${totalGain} btc\nNew price: ${invItem.item.price} btc\n----------------\n`);
            try {
                saveStateSync(this.money.currentMoney, this.inventory.items.map(i => ({ id: i.item.id, quantity: i.quantity })) )
                logTransactionSync(`SELL ${invItem.item.id} ${invItem.item.name} x${qtyInput} for ${totalGain}btc`)
            } catch (e) {
                console.error("Failed to persist after sale:", e);
            }
        }
    }

    showStats() {
        console.log("You currently have:", this.money.currentMoney, "bitcoin(s)!\nYour inventory:");
        this.inventory.showInventory();
    }
}