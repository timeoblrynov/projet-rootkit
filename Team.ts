import Character from "./Character.ts";
import Objects from "./Object.ts";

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
    private _characterList: Character[];
    private _btcAmount: number;
    private _objectList: Objects[];
    private _inventoryWeight: number;

    constructor ( characterList: Character[], btcAmount: number, objectList: Objects[], inventoryWeight: number ) {
        this._characterList = characterList
        this._btcAmount = btcAmount
        this._objectList = objectList
        this._inventoryWeight = inventoryWeight
    }

    get characterList(): Character[] {
        return this._characterList
    }

    set characterList(value: Character[]) {
        this._characterList = value
    }

    get btcAmount(): number {
        return this._btcAmount
    }

    set btcAmount(value: number) {
        this._btcAmount = value
    }

    get objectList(): Objects[] {
        return this._objectList
    }

    set objectList(value: Objects[]) {
        this._objectList = value
    }

    get inventoryWeight(): number {
        return this._inventoryWeight
    }

    set inventoryWeight(value: number) {
        this._inventoryWeight = value
    }

    showBitcoin = () => {
        return Number(this._btcAmount);
    }

    btcTransac = ( quantity: number, txType: string ) => {
        txType === "+" ? this._btcAmount += quantity : console.log("Vous n'avez pas assez de btc !");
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
        for (let i = 0; i < this._characterList.length; i++){
            if (this._characterList[i].checkIsDead()){
                count++;
            }
        }
        if (count === this._characterList.length){
            return true;
        }
        return false;
    }
}