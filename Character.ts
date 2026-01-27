import { Object } from "./Object.ts";
export default class Character {

    intel : number;
    power : number;
    speed : number;

    spe : string;

    currHealth : number;
    maxHealth : number;

    isDead : boolean = true;

    constructor (intel : number, power : number, speed : number, spe : string, max_health : number){
        this.intel = intel
        this.power = power
        this.speed = speed
        this.spe = spe
        this.maxHealth = max_health
        this.currHealth = max_health
    }

    checkIsDead = () : boolean => {
        if (this.currHealth <= 0){
            this.isDead = true
            return true
        }
        return false
    }
    
    heal = (obj : Object) : boolean => {
        if (obj.name == ""){
            this.currHealth += 10
        } else {
            if (obj.type != "heal"){
                console.error("L'objet utilisé n'est pas un objet aidant à la réparation ! Vous réparez votre système normalement")
                this.currHealth += 10
            } else {
                this.currHealth += obj.use()
            }
        }
        if (this.currHealth>this.maxHealth){
            this.currHealth = this.maxHealth
        }
        return true
    }

    fireWall = (obj : Object) : boolean => {
        if (obj.type!="shield"){
            console.error("L'objet utilisé n'est pas un objet vous protégeant ! Vous ne vous protégez donc pas")
            return false
        } else {
            this.currHealth += obj.use()
            return true
        }
    }

    assault = (obj : Object) : number => {
        if (obj.type!="virus"){
            console.error("L'objet utilisé n'est pas un virus ! Vous lancez donc une attaque phising")
            return 5
        } else {
            return obj.use()
        }
    }

    takeDamage = (damage : number) : boolean =>{
        
        this.currHealth -= damage
        this.checkIsDead()
        return true
    }
}