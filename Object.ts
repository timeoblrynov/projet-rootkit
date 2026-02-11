export default class Objects {
    id: number;
    name: string;
    icon: string;
    price: number;
    type: string;
    value: number;

    constructor(id: number, name: string, icon: string, price: number, type: string, value: number) {
        this.id = id;
        this.name = name;
        this.icon = icon;
        this.price = price;
        this.type = type;
        this.value = value;
    }

    use(): number {
        return this.value;
    }
    
}