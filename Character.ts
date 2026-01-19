export class Character {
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
    
    heal = (obj : Object = "nothing") : boolean => {
        if (obj = "nothing"){
            this.currHealth += 10
        } else {
            this.currHealth += obj.use()
        }
        if (this.currHealth>this.maxHealth){
            this.currHealth = this.maxHealth
        }
        return true
    }
}