import Character from "./Character.ts"
import { Items, Teams } from "./config.ts"
import Team from "./Team.ts"

export default class DarkWeb {

    inventory: []
    currentMoney: number

    constructor ( inv: [], currentMoney: number ) {
        this.inventory = inv
        this.currentMoney = currentMoney
    }

    randomItem( maxItem: number ) {
        let finalItems: number[] = []

        while (finalItems.length < maxItem) {
            let generateId = Math.floor(Math.random() * Items.length)

            if ( !finalItems.includes( generateId )) { finalItems.push(generateId) }
        }

        return finalItems
    }

    buy() {
        const itemShop = this.randomItem(3)
        while (true) {
            console.log("Bienvenue sur le darkweb, voici les items actuellement disponibles :");

            itemShop?.map( ( v, k ) => (
                console.log(`- [ ${k + 1} ] | ${Items[v].icon}  - ${Items[v].name} / ${Items[v].price} btc`)
            ))

            let userInput = prompt("Veuillez choisir un item a acheter ( rentrer l'id ) :")

            
        }
    }

    showStats( money: number ) {
        console.log("Vous avez actuellement : ", this.currentMoney, " bitcoin(s) !\nVoici votre inventaire :");
        this.inventory.map( (el) => (
            console.log("- ", el)
        ))
        
    }
}

let test = new DarkWeb([], 15)
test.buy()