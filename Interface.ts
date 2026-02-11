// deno-lint-ignore-file no-fallthrough no-cond-assign
import { log } from "node:console";
import OurTeam from "./OurTeam.ts";
import Team from "./Team.ts";
import Character from "./Character.ts";
import InfoTeam from "./infoTeam.ts";
import { Entreprise } from "./Entreprise.ts";
import { stringify } from "node:querystring";
import { GameManager } from "./GameManager.ts";
import Inventory from "./Inventory.ts";
import Money from "./moneyManagement.ts";
import DarkWeb from "./Darkweb.ts";

export default class Game {
    private ourTeam : Team = new Team([],0,[],0);
    private teamAdv : Entreprise = new Entreprise(new Team([],0,[],0),0,"",0);
    private infTeam : InfoTeam = new InfoTeam;

    private colorize = (...args: any) => ({
        black: `\x1b[30m${args.join(" ")}`,
        red: `\x1b[31m${args.join(" ")}`,
        blue: `\x1b[34m${args.join(" ")}`,
        white: `\x1b[37m${args.join(" ")}`,
        green: `\x1b[32m${args.join(" ")}`,
        yellow: `\x1b[33m${args.join(" ")}`,
        bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
        bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
        bgGreen: `\x1b[42m${args.join(" ")}\x1b[0m`,
    });

    private inventory: Inventory;
    private money: Money;
    private darkweb: DarkWeb;

    constructor() {
        this.inventory = new Inventory(10)
        this.money = new Money(100)
        this.darkweb = new DarkWeb(this.inventory, this.money);
        // no persistence: starting with default money and empty inventory
    }

    private startText: string = `  
        --------------------------------------------------------------------

        '########:::'#######:::'#######::'########:'##:::'##:'####:'########
        ##.... ##:'##.... ##:'##.... ##:... ##..:: ##::'##::. ##::... ##..::
        ##:::: ##: ##:::: ##: ##:::: ##:::: ##:::: ##:'##:::: ##::::: ##::::
        ########:: ##:::: ##: ##:::: ##:::: ##:::: #####::::: ##::::: ##::::
        ##.. ##::: ##:::: ##: ##:::: ##:::: ##:::: ##. ##:::: ##::::: ##::::
        ##::. ##:: ##:::: ##: ##:::: ##:::: ##:::: ##:. ##::: ##::::: ##::::
        ##:::. ##:. #######::. #######::::: ##:::: ##::. ##:'####:::: ##::::
        ..:::::..:::.......::::.......::::::..:::::..::::..::....:::::..::::
        THE GAME :::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
        ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::                                                                                 
        01001001  01100001 01101101  01101110 01101111 01110100  01100001 ---
        01110100 01100101 01100001 00101101 01110000 01101111 01110100 ------

    `;

    private input = "";
    private inputAttacker = ""
    private inputVirus = "";
    private inputOppo = ""
    private inputItems = "";
    private targetVirus = "";
    private targetItems = "";
    private gameManager = new GameManager(10,10000)

    private help = `
        Welcome to your hacker interface, you can do what you want if you have money !!!
        But becarfule we're watching you :)
        
        clear or cls :
        Usage: clear [options]

        ls or l :
        Usage: ls [OPTION]... [FILE]...
        Display information about FILES (in the current directory by default).

        help :
        Usage: View all the controls

        nmap :
        Usage: Choose which entreprise attack

        darkweb : 
        Usage: Enter in the darweb to buy somethings 
        
        status :
        Usage: Watch the game status
        
        exit :
        Usage: Exit the game
    `;


    start() {
        console.log(this.colorize(this.startText).red)
    }

    chooseTeam(){
        while (true) {
            console.log(this.colorize("Vous pouvez choisir trois équipe différente :").green);
            console.log(this.colorize("1- Un petit génie qui s'amuse").green);
            console.log(this.colorize("2- Une équipe de hackers clandestins qui ont besoin d'argent pour survivre dans un pays en crise").green);
            console.log(this.colorize("3- Un état dictatorial qui veut récupérer de l'argent").green);
            const choice = this.promptChoice("Votre choix ? : ", 3)
            if (choice === null) {
                continue
            }
            if (choice === 1) {
                this.infTeam.initTeamT = "team solo";
                this.ourTeam = this.infTeam.infoTeam
                return
            }
            if (choice === 2) {
                this.infTeam.initTeamA = "team pauvre/smart";
                this.ourTeam = this.infTeam.infoTeam
                return
            }
            if (choice === 3) {
                this.infTeam.initTeamR = "team rich/dumb";
                this.ourTeam = this.infTeam.infoTeam
                return
            }
        }
    }

    chooseEntreprise(){
        //lancer un choix de cible
        while (true) {
            console.log(this.colorize("Vous pouvez choisir trois entreprise à attaquer différente :").green);
            console.log(this.colorize("1- Pare-Feuillage (Fleuriste)").green);
            console.log(this.colorize("2- L'Intérêt Brut ᶠᵒʳᶜᵉ (Banque)").green);
            console.log(this.colorize("3- Catcaclismisque (CAC40)").green);
            const choice = this.promptChoice("Votre choix ? : ", 3)
            if (choice === null) {
                continue
            }
            if (choice === 1) {
                this.infTeam.niv1 = "Pare-Feuillage";
            }
            if (choice === 2) {
                this.infTeam.niv2 = "Intérêt Brut ᶠᵒʳᶜᵉ";
            }
            if (choice === 3) {
                this.infTeam.niv3 = "Catcaclismisque";
            }
            this.teamAdv = this.infTeam.teamAdv
            console.log(this.colorize("Your choice is great").bgGreen)
            this.fight()
            return
        }
    }

    terminal() {
        while (true) {
            this.input = prompt(this.colorize("root@rootkit:~# ").white) as string;
            if (!this.input || this.input.trim() === "") {
                continue
            }
            switch (this.input) {
                case "l":
                case "ls":
                    console.log(this.colorize("help.txt").black)
                    break;
                case "h":
                case "help":
                    console.log(this.colorize(this.help).white)
                    break;
                case "cls":
                case "clear":
                    console.clear()
                    break;
                case "nmap":
                    this.chooseEntreprise()
                    break;
                case "darkweb":
                    this.darkWebOn()
                    break;
                case "exit":
                    return
                case "status":
                    this.progression(48, false)
                    this.progression(82, true)
                    break;
                default:
                    console.log(this.colorize(`${this.input} : command not found`).black)

            }
        }
    }

    fight(){
        console.clear()
        console.log(this.colorize("Welcome to your attack interface !\n").bgRed)
        while (true){
            this.oneRoundTeam()
            if (this.teamAdv.team.CheckIsDead()){
                this.showRoundStatus()
                this.win()
                break
            }
            this.oneRoundAdv()
            this.showRoundStatus()
            if (this.ourTeam.CheckIsDead()){
                this.lose()
                break
            }
            this.waitForRound()
        }

    }

    oneRoundAdv(){
        //ligne d'en dessous a compléter pour que l'adversaire attaque avec son objet de base
        if (this.ourTeam.characterList.length === 0 || this.teamAdv.team.characterList.length === 0) {
            return
        }
        const targetIndex = this.gameManager.generateRandomProba(this.ourTeam.characterList.length)
        const attackerIndex = this.gameManager.generateRandomProba(this.teamAdv.team.characterList.length)
        const attacker = this.teamAdv.team.characterList[attackerIndex]
        const target = this.ourTeam.characterList[targetIndex]
        if (!attacker || !target) {
            return
        }
        const baseObject = this.teamAdv.team.objectList[0]
        target.takeDamage(attacker.assault(baseObject))
    }

    oneRoundTeam() {
        const aliveAttackers = this.getAliveCharacters(this.ourTeam)
        if (aliveAttackers.length === 0) {
            console.log(this.colorize("No attackers available").yellow)
            return
        }
        console.log("---------------- YOUR ATTACKER -----------------")
        for (let i=0;i<aliveAttackers.length;i++){
            console.log(this.colorize(`${i+1}- ${aliveAttackers[i].name}`).white)
        }
        console.log("---------------------------------------------\n")
        const attackerChoice = this.promptChoice("Choose an attacker : ", aliveAttackers.length)
        if (attackerChoice === null) {
            return
        }
        const attacker = aliveAttackers[attackerChoice - 1]

        console.log("---------------- ACTION -----------------")
        console.log(this.colorize("1- Attaquer").white)
        console.log(this.colorize("2- Soigner").white)
        console.log(this.colorize("3- Defendre").white)
        console.log("---------------------------------------------\n")
        const actionChoice = this.promptChoice("Choose an action: ", 3)
        if (actionChoice === null) {
            return
        }

        if (actionChoice === 1) {
            const aliveOpponents = this.getAliveCharacters(this.teamAdv.team)
            if (aliveOpponents.length === 0) {
                console.log(this.colorize("No opponents available").yellow)
                return
            }
            console.log("---------------- YOUR OPPONENT -----------------")
            for (let x=0;x<aliveOpponents.length;x++){
                console.log(this.colorize(`${x+1}- ${aliveOpponents[x].name}`).white)
            }
            console.log("---------------------------------------------\n")
            const opponentChoice = this.promptChoice("Choose an opponent: ", aliveOpponents.length)
            if (opponentChoice === null) {
                return
            }
            const target = aliveOpponents[opponentChoice - 1]

            const virusItems = this.inventory.items.filter((invItem) => invItem.item.type === "virus")
            if (virusItems.length === 0) {
                const damage = attacker.assault()
                const wasAlive = target.currHealth > 0
                target.takeDamage(damage)
                this.awardBountyIfDefeated(wasAlive, target)
                return
            }
            console.log("---------------- VIRUS INVENTORY -----------------")
            for (let z=0;z<virusItems.length;z++){
                const invItem = virusItems[z]
                console.log(this.colorize(`${z+1}- ${invItem.item.name} x${invItem.quantity}`))
            }
            console.log("---------------------------------------------\n")
            const virusChoice = this.promptChoice("Choose a virus: ", virusItems.length)
            if (virusChoice === null) {
                return
            }
            const selectedObject = virusItems[virusChoice - 1].item
            const damage = attacker.assault(selectedObject)
            const wasAlive = target.currHealth > 0
            target.takeDamage(damage)
            this.awardBountyIfDefeated(wasAlive, target)
            this.inventory.updateItem("-", selectedObject, 1)
            return
        }

        if (actionChoice === 2) {
            const healItems = this.inventory.items.filter((invItem) => invItem.item.type === "heal")
            let selectedObject: (typeof healItems[number] | undefined)
            if (healItems.length > 0) {
                console.log("---------------- HEAL ITEMS -----------------")
                for (let z=0;z<healItems.length;z++){
                    const invItem = healItems[z]
                    console.log(this.colorize(`${z+1}- ${invItem.item.name} x${invItem.quantity}`))
                }
                console.log("---------------------------------------------\n")
                const healChoice = this.promptChoice("Choose a healing item (or press Enter to use basic heal): ", healItems.length, true)
                if (healChoice !== null) {
                    selectedObject = healItems[healChoice - 1]
                }
            }
            const aliveAllies = this.getAliveCharacters(this.ourTeam)
            if (aliveAllies.length === 0) {
                console.log(this.colorize("No allies available").yellow)
                return
            }
            console.log("---------------- HEAL TARGET -----------------")
            for (let h=0;h<aliveAllies.length;h++){
                console.log(this.colorize(`${h+1}- ${aliveAllies[h].name}`).white)
            }
            console.log("---------------------------------------------\n")
            const allyChoice = this.promptChoice("Choose an ally to heal: ", aliveAllies.length)
            if (allyChoice === null) {
                return
            }
            const target = aliveAllies[allyChoice - 1]
            if (selectedObject) {
                target.heal(selectedObject.item)
                this.inventory.updateItem("-", selectedObject.item, 1)
            } else {
                target.heal()
            }
            return
        }

        if (actionChoice === 3) {
            const defItems = this.inventory.items.filter((invItem) => invItem.item.type === "def" || invItem.item.type === "shield")
            let selectedObject: (typeof defItems[number] | undefined)
            if (defItems.length > 0) {
                console.log("---------------- DEFENSE ITEMS -----------------")
                for (let z=0;z<defItems.length;z++){
                    const invItem = defItems[z]
                    console.log(this.colorize(`${z+1}- ${invItem.item.name} x${invItem.quantity}`))
                }
                console.log("---------------------------------------------\n")
                const defChoice = this.promptChoice("Choose a defense item (or press Enter to use basic defense): ", defItems.length, true)
                if (defChoice !== null) {
                    selectedObject = defItems[defChoice - 1]
                }
            }
            const aliveAllies = this.getAliveCharacters(this.ourTeam)
            if (aliveAllies.length === 0) {
                console.log(this.colorize("No allies available").yellow)
                return
            }
            console.log("---------------- DEFENSE TARGET -----------------")
            for (let h=0;h<aliveAllies.length;h++){
                console.log(this.colorize(`${h+1}- ${aliveAllies[h].name}`).white)
            }
            console.log("---------------------------------------------\n")
            const allyChoice = this.promptChoice("Choose an ally to defend: ", aliveAllies.length)
            if (allyChoice === null) {
                return
            }
            const target = aliveAllies[allyChoice - 1]
            if (selectedObject) {
                target.fireWall(selectedObject.item)
                this.inventory.updateItem("-", selectedObject.item, 1)
            } else {
                target.fireWall()
            }
            return
        }
    }

    /*targetVirusOn() {
        console.log("\n---------------- YOUR TARGETS ---------------")
        // Récupérer les targets
        console.log("---------------------------------------------\n")
        console.log("[1] : Target 1")
        console.log("[2] : Target 2")
        console.log("[0] : Exit \n")
        this.targetVirus = prompt(this.colorize("Choose a target : ").white) as string;
        switch (this.inputVirus) {
            case "1":
                console.log(`Targets : ${this.targetVirus}`)
                break;
            case "2":
                console.log(`Targets : ${this.targetVirus}`)
                break;
            case "0":
                this.terminal()
                break;
            default:
                console.log(this.colorize(`[ERROR] : You have to choose a target !`).black)
        }
    }*/

    darkWebOn() {
        let stay = true;

        while (stay) {
            console.clear()
            console.log("\nWelcome to the Dark Web!");
            console.log("1 - Buy an item from the Dark Web");
            console.log("2 - Sell an item on the Dark Web");
            console.log("0 - Exit Dark Web");

            const input = prompt(this.colorize("Choose an action: ").white) as string;

            switch (input) {
                case "1":
                    this.darkweb.buy();
                    break;
                case "2":
                    this.darkweb.sell();
                    break;
                case "0":
                    stay = false;
                    break;
                default:
                    console.log(this.colorize("Invalid choice!").red);
            }
        }
    }

    progression(Health: number, isEnemy: boolean) {
        let progress = 0
        let progressBarre = ""
        console.log("YOUR LIFE : ")
        while (100 !== progress) {
            if (Health > progress) {
                progressBarre += "■"
            } else {
                progressBarre += "□"
            }
            progress += 1
        }
        if (isEnemy) {
            console.log(this.colorize(progressBarre).blue)
            return
        }
        console.log(this.colorize(progressBarre).yellow)
    }

    showRoundStatus() {
        console.log("\n---------------- ROUND STATUS ----------------")
        console.log("YOUR TEAM:")
        for (const character of this.ourTeam.characterList) {
            const maxHealth = character.maxHealth <= 0 ? 1 : character.maxHealth
            const percent = Math.max(0, Math.min(100, Math.floor((character.currHealth / maxHealth) * 100)))
            console.log(this.colorize(character.name).white)
            this.progression(percent, false)
        }
        console.log("ENEMY TEAM:")
        for (const character of this.teamAdv.team.characterList) {
            const maxHealth = character.maxHealth <= 0 ? 1 : character.maxHealth
            const percent = Math.max(0, Math.min(100, Math.floor((character.currHealth / maxHealth) * 100)))
            console.log(this.colorize(character.name).white)
            this.progression(percent, true)
        }
        console.log("-----------------------------------------------\n")
    }

    awardBountyIfDefeated(wasAlive: boolean, target: Character) {
        if (!wasAlive || target.currHealth > 0) {
            return
        }
        const reward = Math.max(5, this.teamAdv.difficulty * 5)
        this.ourTeam.btcAmount += reward
        console.log(this.colorize(`Bounty earned: +${reward} btc`).green)
    }

    private getAliveCharacters(team: Team): Character[] {
        return team.characterList.filter((character) => character.currHealth > 0)
    }

    private promptChoice(message: string, max: number, allowEmpty: boolean = false): number | null {
        while (true) {
            const raw = prompt(this.colorize(message).white)
            if (raw === null) {
                return null
            }
            const trimmed = raw.trim()
            if (allowEmpty && trimmed === "") {
                return null
            }
            const parsed = Number(trimmed)
            if (!Number.isInteger(parsed) || parsed < 1 || parsed > max) {
                console.log(this.colorize("Invalid choice").yellow)
                continue
            }
            return parsed
        }
    }

    waitForRound() {
        prompt(this.colorize("Press Enter to continue...").white)
    }

    dead() {
        console.log(this.colorize("         WARNING !            ").bgRed)
        console.log(this.colorize("You are dead, your bad :(").red)
        console.log(this.colorize("         WARNING !            ").bgRed)
    }

    lose() {
        console.log(this.colorize("         WARNING !            ").bgRed)
        console.log(this.colorize("You lose, your bad :(").red)
        console.log(this.colorize("         WARNING !            ").bgRed)
    }

    win() {
        console.log(this.colorize("         CONGRATULATION !            ").bgGreen)
        console.log(this.colorize("You win, you are very strong :)").green)
        console.log(this.colorize("         CONGRATULATION !            ").bgGreen)
    }
}