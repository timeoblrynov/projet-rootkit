import { Items } from "./config.ts";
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

            console.log("Bienvenue sur le darkweb, voici les items actuellement disponibles :\n");

            console.log(`[0] - Retour`);
            itemShop.forEach((item, index) => {
                console.log(`[ ${index + 1} ] | { ${item.icon} } - ${item.name} ( ${item.price} btc )`)
            })

            const userInput = Number(prompt("Veuillez choisir un item a acheter ( rentrer l'id ) :"))
            if (userInput === 0) break;

            const itemIndex = userInput - 1
            const item = itemShop[itemIndex];

            if (!item) { console.log("Choix invalide !"); continue };

            const paid = this.money.updateMoney("-", item.price)

            if (!paid) { console.log("Vous n'avez pas assez de bitcoin !"); continue; }

            this.inventory.updateItem("+", item, 1);

            console.log(`[ ${item.icon} ] - ${item.name} ajouté a votre inventaire !`);
        }
    }

    sell() {
        while (true) {
            if (this.inventory.items.length === 0) {
                console.log("Vous n'avez aucun item à vendre !");
                break;
            }

            console.log("\nVoici vos items disponibles à la vente :\n");
            this.inventory.items.forEach((invItem, index) => {
                console.log(`[ ${index + 1} ] | { ${invItem.item.icon} } - ${invItem.item.name} ( ${invItem.item.price} btc ) x ${invItem.quantity}`);
            });
            console.log(`[ 0 ] - Retour`);

            const userInput = Number(prompt("Quel item souhaitez-vous vendre ? "));
            if (userInput === 0) break;

            const itemIndex = userInput - 1;
            const invItem = this.inventory.items[itemIndex];
            if (!invItem) { console.log("Choix invalide !"); continue; }

            this.inventory.updateItem("-", invItem.item, 1);
            this.money.updateMoney("+", invItem.item.price);

            console.log(`[ ${invItem.item.icon} ] - ${invItem.item.name} vendu pour ${invItem.item.price} btc !`);
        }
    }

    showStats() {
        console.log("Vous avez actuellement : ", this.money.currentMoney, " bitcoin(s) !\nVoici votre inventaire :\n");
        console.log("Voici votre inventaire :");
        this.inventory.showInventory();
    }
}