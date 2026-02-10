import { Items } from "./config.ts";
import Inventory from "./Inventory.ts";
import Money from './moneyManagement.ts';

export default class DarkWeb {
    inventory: Inventory
    money: Money

    constructor ( inventory: Inventory, money: Money ) {
        this.inventory = inventory
        this.money = money
    }

    randomItem( maxItem: number ) {
        const finalItems: number[] = []

        while (finalItems.length < maxItem) {
            const generateId = Math.floor(Math.random() * Items.length)


            if ( !finalItems.includes( generateId ) ) { finalItems.push(generateId) }
        }

        return finalItems
    }

    buy() {
        while (true) {
            const itemShop = this.randomItem(3)

            console.log("Bienvenue sur le darkweb, voici les items actuellement disponibles :\n");

            itemShop.forEach((id, index) => {
                console.log(`[${index + 1}] | { ${Items[id].icon} } - ${Items[id].name} ( ${Items[id].price} btc )`)
            })

            let userInput = Number(prompt("Veuillez choisir un item a acheter ( rentrer l'id ) ( 5 pour quittez le darkweb ! ) :"))
            if ( userInput === 5 ) break;
            userInput -= 1;
            const itemId = itemShop[userInput];

            if ( itemId === undefined ) { console.log("Choix invalide !"); continue };

            const item = Items[itemId]
            const paid = this.money.updateMoney("-", item.price);

            if (!paid) { console.log("Vous n'avez pas assez de bitcoin !"); continue }

            this.inventory.updateItem("+", item.id, 1);

            console.log(`[ ${item.icon} ] - ${item.name} ajouté a votre inventaire !`);
        }
    }

    showStats() {
        console.log("Vous avez actuellement : ", this.money.currentMoney, " bitcoin(s) !\nVoici votre inventaire :\n");

        this.inventory.items.map( (el) => (
            console.log(`- Item ${Items[el.item_id].name} x${el.quantity}`)
        ))
    }
}

const inventory = new Inventory(5);
const money = new Money(15);
const darkweb = new DarkWeb(inventory, money);

darkweb.showStats();
darkweb.buy();
darkweb.showStats();