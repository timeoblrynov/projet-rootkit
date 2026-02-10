export default class Money {
    currentMoney: number;

    constructor( currentMoney: number ) {
        this.currentMoney = currentMoney
    };

    updateMoney(type: "+" | "-", amount: number) {
        if ( amount <= 0 ) return false;
        if ( type === "+" ) {
            this.currentMoney += amount
            return true;
        } else if ( type === "-" ) {
            if ( this.currentMoney < amount ) return false;
            this.currentMoney -= amount
            return true
        }
        return false
    }
}