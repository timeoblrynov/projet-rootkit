// Faire fonction qui vérifie si l'équipe est morte

import { Items, Teams } from "./config.ts"

export default class Team {
    // characterList: [];
    btcAmount: number;
    isAdv: boolean;
    objectList: [];
    inventoryWeight: number;
    maxInventoryWeight: number;

    constructor ( btcAmount: number, isAdv: boolean, objectList: [], inventoryWeight: number, maxInventoryWeight: number ) {
        // this.characterList = characterList
        this.btcAmount = btcAmount
        this.isAdv = isAdv
        this.objectList = objectList
        this.inventoryWeight = inventoryWeight
        this.maxInventoryWeight = maxInventoryWeight
    }

    showTeam = () => {
        let finalTeam = ""
        Teams.map( (el) => (
            finalTeam += "- ", el, "\n"
        ))
        console.log("Voici votre équipe : \nfinalTeam");
    }

    get showBitcoin () {
        return Number(this.btcAmount)
    }

    btcTransac ( quantity: number, txType: string ) {
        txType === "+" ? this.btcAmount += quantity : this.btcAmount -= quantity;
    }

    canBuy ( totalPrice: number ) {
        if ( this.showBitcoin >= totalPrice ) { 
            return true
        } else {
            return false
        }
    }

    // Purchase = ( itemId: number, quantity: number ) => {
    //     const finalPrice = Items[itemId].price * quantity
    //     const canBuy = this.canBuy( finalPrice )
    //     if ( canBuy ) {
    //         this.btcTransac( finalPrice, "-")
    //     }
    // }
}

let team1 = new Team(15, false, [], 0.0, 15)
console.log(team1.showTeam());