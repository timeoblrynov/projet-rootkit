import Objects from "./Object.ts";

export default class Character {
    private _name : string

    private _intel : number;
    private _power : number;
    private _speed : number;

    private _spe : string;

    private _currHealth : number;
    private _maxHealth : number;
    private _shieldPoints : number = 0;

    private _isDead : boolean = true;

    constructor (name : string, intel : number, power : number, speed : number, spe : string, max_health : number){
        this._name = name
        this._intel = intel
        this._power = power
        this._speed = speed
        this._spe = spe
        this._maxHealth = max_health
        this._currHealth = max_health
    }

    get name(): string {
        return this._name
    }

    get intel(): number {
        return this._intel
    }

    get power(): number {
        return this._power
    }

    get speed(): number {
        return this._speed
    }

    get spe(): string {
        return this._spe
    }

    get currHealth(): number {
        return this._currHealth
    }

    get maxHealth(): number {
        return this._maxHealth
    }

    get shieldPoints(): number {
        return this._shieldPoints
    }

    get isDead(): boolean {
        return this._isDead
    }

    checkIsDead() : boolean {
        if (this._currHealth <= 0){
            this._isDead = true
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
        const bonusHeal = Math.floor(this._intel * 0.3) + Math.floor(this._speed * 0.05)
        this._currHealth += baseHeal + bonusHeal
        if (this._currHealth>this._maxHealth){
            this._currHealth = this._maxHealth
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
        const bonusShield = Math.floor(this._intel * 0.2) + Math.floor(this._speed * 0.1)
        this._shieldPoints = Math.max(0, baseShield + bonusShield)
        return true
    }

    assault = (obj?: Objects) : number => {
        let baseDamage = 5
        if (!obj || obj.type!="virus"){
            console.error("This item is not a virus ! You use a phising attack")
        } else {
            baseDamage = obj.use()
        }
        const bonusDamage = Math.floor(this._power * 0.3) + Math.floor(this._speed * 0.1) + Math.floor(this._intel * 0.05)
        return Math.max(1, baseDamage + bonusDamage)
    }

    takeDamage = (damage : number) : boolean =>{
        const wasAlive = this._currHealth > 0
        const mitigated = Math.max(0, damage - this._shieldPoints)
        this._shieldPoints = Math.max(0, this._shieldPoints - damage)
        this._currHealth -= mitigated
        this.checkIsDead()
        if (wasAlive && this._currHealth <= 0) {
            console.log(`${this._name} is dead.`)
        }
        return true
    }
    
}