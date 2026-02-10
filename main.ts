import { GameManager } from './GameManager.ts'
import Game from './Interface.ts'

const gameOn = new Game()
gameOn.start()
gameOn.chooseTeam()
gameOn.terminal()