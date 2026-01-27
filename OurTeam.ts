import Team from "./Team.ts"
import {GameManager} from "./GameManager.ts"
import Character from "./Character.ts"

export class OurTeam extends Team {
    override Round(adv : Character): void {
        const choice = GameManager.ChooseChara(this.characterList)
        const obj = GameManager.ChooseObj(this.objectList)
        adv.takeDamage(choice.assault(obj))
    }
}