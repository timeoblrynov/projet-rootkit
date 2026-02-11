import { MarketItems } from "./infoMarket.ts";
import Objects from "./Object.ts";

type inv = {
    item: Objects,
    quantity: number,
}

export default class Inventory {
    private _items: inv[] = [];
    private _numberItems: number;
    private _maxItems: number;

    constructor(maxItems: number) {
        this._items = [],
        this._numberItems = 0,
        this._maxItems = maxItems
    };

    get items(): inv[] {
        return this._items
    }

    addRandomItem(quantity: number = 1) {
        if (this._numberItems >= this._maxItems) return;

        const randomIndex = Math.floor(Math.random() * MarketItems.length);
        const randomItem = MarketItems[randomIndex];

        this.updateItem("+", randomItem, quantity);
    }

    updateItem(type: "+" | "-", item: Objects, quantity: number) {
        if (quantity <= 0) return;

        const index = this._items.findIndex(i => i.item.id === item.id);
        if (type === "+") {
            if (index !== -1) {
                this._items[index].quantity += quantity;
            } else {
                if (this._numberItems >= this._maxItems) return;

                this._items.push({
                    item,
                    quantity
                });
                this._numberItems++;
            }
        }
        if (type === "-") {
            if (index === -1) return;

            this._items[index].quantity -= quantity;

            if (this._items[index].quantity <= 0) {
                this._items.splice(index, 1);
                this._numberItems--;
            }
        }
    }

    showInventory() {
        console.log("Voici votre inventaire :");

        if (this._items.length === 0) {
            console.log("Vous n'avez pour le moment aucun item !");
            return;
        }

        this._items.forEach(v => {
            console.log(`- [ ${v.item.icon} ] - ${v.item.name} x${v.quantity}`);
        });
    }
}