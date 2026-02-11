import Objects from "./Object.ts";
export default class Character {
    name : string

    intel : number;
    power : number;
    speed : number;

    spe : string;

    currHealth : number;
    maxHealth : number;
    shieldPoints : number = 0;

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

    checkIsDead() : boolean {
        if (this.currHealth <= 0){
            this.isDead = true
            return true
        }
        return false
    }
    
    heal = (obj?: Objects) : boolean => {
        let baseHeal = 10
        if (obj && obj.name != ""){
            if (obj.type != "heal"){
                console.error("This item is not a healing object ! You repair your system normaly")
            } else {
                baseHeal = obj.use()
            }
        }
        const bonusHeal = Math.floor(this.intel * 0.3) + Math.floor(this.speed * 0.05)
        this.currHealth += baseHeal + bonusHeal
        if (this.currHealth>this.maxHealth){
            this.currHealth = this.maxHealth
        }
        return true
    }

    fireWall = (obj?: Objects) : boolean => {
        let baseShield = 5
        if (obj && obj.type!="shield" && obj.type!="def"){
            console.error("This item is not a protective item! You protect it normally.")
        } else if (obj) {
            baseShield = obj.use()
        }
        const bonusShield = Math.floor(this.intel * 0.2) + Math.floor(this.speed * 0.1)
        this.shieldPoints = Math.max(0, baseShield + bonusShield)
        return true
    }

    assault = (obj?: Objects) : number => {
        let baseDamage = 5
        if (!obj || obj.type!="virus"){
            console.error("This item is not a virus ! You use a phising attack")
        } else {
            baseDamage = obj.use()
        }
        const bonusDamage = Math.floor(this.power * 0.3) + Math.floor(this.speed * 0.1) + Math.floor(this.intel * 0.05)
        return Math.max(1, baseDamage + bonusDamage)
    }

    takeDamage = (damage : number) : boolean =>{
        const mitigated = Math.max(0, damage - this.shieldPoints)
        this.shieldPoints = Math.max(0, this.shieldPoints - damage)
        this.currHealth -= mitigated
        this.checkIsDead()
        return true
    }
    
}