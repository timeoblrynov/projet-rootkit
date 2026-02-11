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
}