import Character from "./Character.ts";

const items = [
    {
        id: 0,
        name: "Test",
        price: 150,
    },
    {
        id: 1,
        name: "Test",
        price: 150,
    },
]

export default class Team {
    characterList: Character[];
    btcAmount: number;
    objectList: [];
    inventoryWeight: number;
    maxWeight: number;

    constructor ( characterList: [], btcAmount: number, objectList: [], inventoryWeight: number, maxWeight: number ) {
        this.characterList = characterList
        this.btcAmount = btcAmount
        this.objectList = objectList
        this.inventoryWeight = inventoryWeight
        this.maxWeight = maxWeight
    }

    showBitcoin = () => {
        return Number(this.btcAmount);
    }

    btcTransac = ( quantity: number, txType: string ) => {
        txType === "+" ? this.btcAmount += quantity : console.log("Vous n'avez pas assez de btc !");
    }

    canBuy = ( totalPrice: number ) => {
        if ( this.showBitcoin() >= totalPrice ) { 
            return true;
        } else {
            return false;
        }
    }

    Purchase = ( itemId: number, quantity: number ) => {
        const finalPrice = this.canBuy(items[itemId].price * quantity);
        if ( finalPrice ) {
            this.btcTransac( quantity, "-")
        }
    }

    Round (adv : Character){
        //fonction prise en charge par les classes enfants : TeamAdv et OurTeam
    }

    CheckIsDead (): boolean{
        let count = 0;
        for (let i = 0; i<this.characterList.length, i++; ){
            if (this.characterList[i].checkIsDead()){
                count++;
            }
        }
        if (count === this.characterList.length){
            return true;
        }
        return false;
    }
}