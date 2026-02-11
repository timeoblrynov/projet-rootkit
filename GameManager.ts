export class GameManager {
    private number : number; // The max number
    private time : number; // In Second

    constructor(number : number, time : number) {
        this.number = number;
        this.time = time * 1000;
    }

    setTimerOn() {
        setTimeout(() => {
            console.log("Thinks") // Do something
        }, this.time);
    }

    generateRandomProba(num : number) : number{
        return Math.floor(Math.random() * num)
    }
}