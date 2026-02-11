import { MarketItems } from "./infoMarket.ts";
import Inventory from "./Inventory.ts";
import Money from './moneyManagement.ts';
import Objects from "./Object.ts";

export default class DarkWeb {
    inventory: Inventory
    money: Money

    constructor(inventory: Inventory, money: Money) {
        this.inventory = inventory
        this.money = money
    }

    randomItem(maxItem: number) {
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
                console.log(`[ ${index + 1} ] | ${item.name} — ${item.price} btc`)
            })

            const userInput = Number(prompt("Enter the item number to buy (0 to go back): "))
            if (userInput === 0) break;

            const itemIndex = userInput - 1
            const item = itemShop[itemIndex];

            if (!item) { console.log("Invalid choice!"); continue };

            const paid = this.money.updateMoney("-", item.price)

            if (!paid) { console.log("You don't have enough bitcoins!"); continue; }

            this.inventory.updateItem("+", item, 1);

            console.log(`${item.name} added to your inventory!`);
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

            const userInput = Number(prompt("Enter the item number to sell (0 to go back): "));
            if (userInput === 0) break;

            const itemIndex = userInput - 1;
            const invItem = this.inventory.items[itemIndex];
            if (!invItem) { console.log("Invalid choice!"); continue; }

            this.inventory.updateItem("-", invItem.item, 1);
            this.money.updateMoney("+", invItem.item.price);

            console.log(`${invItem.item.name} sold for ${invItem.item.price} btc!`);
        }
    }

    showStats() {
        console.log("You currently have:", this.money.currentMoney, "bitcoin(s)!\nYour inventory:");
        this.inventory.showInventory();
    }
}