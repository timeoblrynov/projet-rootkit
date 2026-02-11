export default class Money {
    private _currentMoney: number;

    constructor( currentMoney: number ) {
        this._currentMoney = currentMoney
    };

    get currentMoney(): number {
        return this._currentMoney
    }

    updateMoney(type: "+" | "-", amount: number) {
        if ( amount <= 0 ) return false;
        if ( type === "+" ) {
            this._currentMoney += amount
            return true;
        } else if ( type === "-" ) {
            if ( this._currentMoney < amount ) return false;
            this._currentMoney -= amount
            return true
        }
        return false
    }
}