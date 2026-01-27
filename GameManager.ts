export class GameManager {
    number : number; // The max number
    time : number; // In Second

    constructor(number : number, time : number) {
        this.number = number;
        this.time = time * 1000;
    }

    setTimerOn() {
        setTimeout(() => {
            console.log("Thinks") // Do some thinks
        }, this.time);
    }

    generateRandomProba() {
        const al = Math.random() * 10
        console.log(Math.floor(al));
    }
}

const virus = new GameManager(10, 5);
virus.generateRandomProba();
virus.setTimerOn();