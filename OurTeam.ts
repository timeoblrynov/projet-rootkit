import Team from "./Team.ts"
import {GameManager} from "./GameManager.ts"
import Character from "./Character.ts"

export class OurTeam extends Team {

    override Round(adv : Character): void {

        const game = new GameManager(10,10)

        const choice = game.ChooseChara(this.characterList)
        const obj = game.ChooseObj(this.objectList)
        adv.takeDamage(choice.assault(obj))
    }
}