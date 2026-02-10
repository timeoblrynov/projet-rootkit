import { Items } from "./config.ts"
import { MarketItems } from "./infoMarket.ts";

type inv = {
    item_id: number,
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

        this.updateItem("+", randomItem.id, quantity);
    }

    updateItem(type: "+" | "-", itemId: number, quantity: number) {
        if (quantity <= 0) return;

        const index = this.items.findIndex(i => i.item_id === itemId);
        if (type === "+") {
            if (index !== -1) {
                this.items[index].quantity += quantity;
            } else {
                if (this.numberItems >= this.maxItems) return;

                this.items.push({
                    item_id: itemId,
                    quantity: quantity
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
            const item = MarketItems.find(m => m.id === v.item_id);
            if (item) {
                console.log(`- [ ${item.icon} ] - ${item.name} x${v.quantity}`);
            } else {
                console.log(`- Item inconnu (id:${v.item_id}) x${v.quantity}`);
            }
        });
    }
}

const test = new Inventory(15);
test.showInventory()