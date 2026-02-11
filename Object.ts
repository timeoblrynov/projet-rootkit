export default class Objects {
    id: number;
    name: string;
    icon?: string;
    price: number;
    type: string;
    value: number;
    stock: number; // -1 for unlimited
    rarity: string;
    volatility: number;

    constructor(id: number, name: string, price: number, type: string, value: number, stock: number = -1, rarity: string = "common", volatility: number = 0.05, icon: string = "") {
        this.id = id;
        this.name = name;
        this.icon = icon;
        this.price = price;
        this.type = type;
        this.value = value;
        this.stock = stock;
        this.rarity = rarity;
        this.volatility = volatility;
    }

    use(): number {
        return this.value;
    }
}