export default class Character {
    currentHealth: number;
    maxHealth: number;
    isDead: boolean;
    brain: number;
    power: number;
    speed: number;
    specialties: string;

    constructor ( currentHealth: number, maxHealth: number, isDead: boolean, brain: number, power: number, speed: number, specialties: string  ) {
        this.currentHealth = currentHealth;
        this.maxHealth = maxHealth;
        this.isDead = isDead;
        this.brain = brain;
        this.power = power;
        this.speed = speed;
        this.specialties = specialties;
    }

    CheckIsDead = ( ) => {
        if ( this.currentHealth <= 0 ) return true;
    }

    GetHealth = () => {
        return Number(this.heal);
    }

    SetDead = () => {
        this.isDead = true
    }

    heal = ( nbr: number, operation: string ) => {
        if ( this.GetHealth() <= 0 ) { this.SetDead(); return };

        if ( operation === "+" ) {
            if ( ( this.currentHealth += nbr ) <= this.maxHealth ) {
                this.currentHealth += nbr
            } else {
                this.currentHealth = 100;
            }
        } else {
            if ( ( this.currentHealth -= nbr ) > 0 ) {
                this.currentHealth -= nbr
            } else {
                this.SetDead()
            }
        }
    }

    assault = () => {

    }
}