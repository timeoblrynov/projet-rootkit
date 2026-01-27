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
    characterList: [];
    btcAmount: number;
    isAdv: boolean;
    objectList: [];
    inventoryWeight: number;
    maxWeight: number;

    constructor ( characterList: [], btcAmount: number, isAdv: boolean, objectList: [], inventoryWeight: number, maxWeight: number ) {
        this.characterList = characterList
        this.btcAmount = btcAmount
        this.isAdv = isAdv
        this.objectList = objectList
        this.inventoryWeight = inventoryWeight
        this.maxWeight = maxWeight
    }

    showBitcoin = () => {
        return Number(this.btcAmount)
    }

    btcTransac = ( quantity: number, txType: string ) => {
        txType === "+" ? this.btcAmount += quantity : console.log("Vous n'avez pas assez de btc !");
    }

    canBuy = ( totalPrice: number ) => {
        if ( this.showBitcoin() >= totalPrice ) { 
            return true 
        } else {
            return false
        }
    }

    Purchase = ( itemId: number, quantity: number ) => {
        const finalPrice = this.canBuy(items[itemId].price * quantity
        if ( finalPrice ) {
            this.btcTransac( quantity, "-")
        }
    }
}