export default class Objects {
    private _id: number;
    private _name: string;
    private _icon: string;
    private _price: number;
    private _type: string;
    private _value: number;

    constructor(id: number, name: string, icon: string, price: number, type: string, value: number) {
        this._id = id;
        this._name = name;
        this._icon = icon;
        this._price = price;
        this._type = type;
        this._value = value;
    }

    get id(): number {
        return this._id;
    }

    get name(): string {
        return this._name;
    }

    get icon(): string {
        return this._icon;
    }

    get price(): number {
        return this._price;
    }

    get type(): string {
        return this._type;
    }

    use(): number {
        return this._value;
    }
    
}