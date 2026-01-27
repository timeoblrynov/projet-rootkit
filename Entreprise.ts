import Team from "./Team.ts"
import  Character  from "./Character.ts";
import { EventEmitter } from "node:stream";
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
            let adv : Character;
            for (const enemie of this.team.characterList){
                if (enemie.currHealth > 0){
                    adv = enemie
                }
            }
            ourTeam.Round(adv)
            if (ourTeam.CheckIsDead()){
                Game.lose();
                return false
            }
            this.team.Round()
            if (this.team.CheckIsDead()){
                Game.win();
                return true
            }
            round++
        }
        console.log("You are to slow, "+ this.name + " kicked you out.")
        return false
    }
}