import { MarketItems } from "./infoMarket.ts";
import Objects from "./Object.ts";

type inv = {
    item: Objects,
    quantity: number,
}

export default class Inventory {
    items: inv[] = [];
    numberItems: number;
    maxItems: number;

    constructor(maxItems: number) {
        this.items = [],
        this.numberItems = 0,
        this.maxItems = maxItems
    };

    addRandomItem(quantity: number = 1) {
        if (this.numberItems >= this.maxItems) return;

        const randomIndex = Math.floor(Math.random() * MarketItems.length);
        const randomItem = MarketItems[randomIndex];

        this.updateItem("+", randomItem, quantity);
    }

    updateItem(type: "+" | "-", item: Objects, quantity: number) {
        if (quantity <= 0) return;

        const index = this.items.findIndex(i => i.item.id === item.id);
        if (type === "+") {
            if (index !== -1) {
                this.items[index].quantity += quantity;
            } else {
                if (this.numberItems >= this.maxItems) return;

                this.items.push({
                    item,
                    quantity
                });
                this.numberItems++;
            }
        }
        if (type === "-") {
            if (index === -1) return;

            this.items[index].quantity -= quantity;

            if (this.items[index].quantity <= 0) {
                this.items.splice(index, 1);
                this.numberItems--;
            }
        }
    }

    showInventory() {
        console.log("Voici votre inventaire :");

        if (this.items.length === 0) {
            console.log("Vous n'avez pour le moment aucun item !");
            return;
        }

        this.items.forEach(v => {
            console.log(`- [ ${v.item.icon} ] - ${v.item.name} x${v.quantity}`);
        });
    }
}