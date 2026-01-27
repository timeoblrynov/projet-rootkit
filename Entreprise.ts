import { interceptors } from "asset:///node/undici/index.d.ts";
import { Character } from "./Character.ts";
export class Entreprise {
    team : Team;
    difficulty : number; // difficulté sur 10
    name : string;
    whereAttack : number

    constructor (team : Team, difficulty : number, name : string, whereAttack : number){
        this.team = team
        this.difficulty = difficulty
        this.name = name
        this.whereAttack = whereAttack
    }

    startFight(ourTeam : Team):boolean{
        let round = 0;
        while (round<20){
            ourTeam.Round()
            if (ourTeam.checkIsDead){
                Game.lose();
                return false
            }
            this.team.Round()
            if (this.team.checkIsDead){
                Game.win();
                return true
            }
            round++
        }
        console.log("You are to slow, "+ this.name + " kicked you out.")
        return false
    }
}