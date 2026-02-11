export default class Objects {
    id: number;
    name: string;
    price: number;
    type: string;
    value: number;
    stock?: number;
    rarity?: string;
    volatility?: number; // fraction, e.g. 0.05 for 5%

    constructor(id: number, name: string, price: number, type: string, value: number, stock: number = -1, rarity: string = "common", volatility: number = 0.05) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.type = type;
        this.value = value;
        this.stock = stock; // -1 means unlimited
        this.rarity = rarity;
        this.volatility = volatility;
    }
}