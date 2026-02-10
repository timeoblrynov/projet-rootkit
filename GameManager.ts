import { loadEnvFile } from "node:process";
import Character from "./Character.ts";
import Objects from "./Object.ts";

export class GameManager {
    number : number; // The max number
    time : number; // In Second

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
        let result = 0
        for (let i=0;i<num;i++){
            result += Math.floor(Math.random())
        }
        return result
    }

    ChooseChara(liste : Character[]){
        for (let i = 0 ; i<liste.length; i++){
            console.log(i + ". "+ liste[i].name)
        }
        const choice = prompt("With which caracter do you want to attack ?", "-1")
        for (let i = 0 ; i<liste.length; i++){
            if (i == parseInt(choice as string)){
                return liste [i]
            }
        }
        console.log("This is not a number attribuate")
        console.log("You choose the first character alive by default")
        for (let i = 0 ; i<liste.length; i++){
            if (liste[i].currHealth>0){
                return liste[i]
            }
        }
        return liste[0]
    }

    ChooseObj(liste : Objects[]) : Objects {
        for (let i = 0 ; i<liste.length; i++){
            console.log(i + ". "+ liste[i].name)
        }
        const choice = prompt("Which object do you want to use ?", "-1")
        for (let i = 0 ; i<liste.length; i++){
            if (i == parseInt(choice as string)){
                return liste [i]
            }
        }
        return liste[0]
    }
}

const virus = new GameManager(10, 5);
virus.generateRandomProba();
virus.setTimerOn();