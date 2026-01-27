import Objects from "./Object.ts";
export default class Character {
    name : string

    intel : number;
    power : number;
    speed : number;

    spe : string;

    currHealth : number;
    maxHealth : number;

    isDead : boolean = true;

    constructor (name : string, intel : number, power : number, speed : number, spe : string, max_health : number){
        this.name = name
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
    
    heal = (obj : Objects) : boolean => {
        if (obj.name == ""){
            this.currHealth += 10
        } else {
            if (obj.type != "heal"){
                console.error("This item is not a healing object ! You repair your system normaly")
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

    fireWall = (obj : Objects) : boolean => {
        if (obj.type!="shield"){
            console.error("This item is not a protective item! You protect it normally.")
            return false
        } else {
            this.currHealth += obj.use()
            return true
        }
    }

    assault = (obj : Objects) : number => {
        if (obj.type!="virus"){
            console.error("This item is not a virus ! You use a phising attack")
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