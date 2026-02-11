import { loadEnvFile } from "node:process";
import Character from "./Character.ts";
import Objects from "./Object.ts";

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