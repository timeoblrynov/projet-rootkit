import Team from "./Team.ts"
import  Character  from "./Character.ts";
import { EventEmitter } from "node:stream";
export class Entreprise {
    private _team : Team;
    private _difficulty : number; // difficulté sur 10
    private _name : string;
    private _whereAttack : number

    constructor (team : Team, difficulty : number, name : string, whereAttack : number){
        this._team = team
        this._difficulty = difficulty
        this._name = name
        this._whereAttack = whereAttack
    }

    get team(): Team {
        return this._team
    }

    set team(value: Team) {
        this._team = value
    }

    get difficulty(): number {
        return this._difficulty
    }

    set difficulty(value: number) {
        this._difficulty = value
    }

    get name(): string {
        return this._name
    }

    set name(value: string) {
        this._name = value
    }

    get whereAttack(): number {
        return this._whereAttack
    }

    set whereAttack(value: number) {
        this._whereAttack = value
    }
}