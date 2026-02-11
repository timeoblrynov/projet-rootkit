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
        // try to restore saved state if present (synchronous)
        try {
            const saved = loadStateSync();
            if (saved) {
                this.money.currentMoney = saved.money;
                const restored = restoreInventoryFromSaved(saved.items);
                // clear current inventory and restore
                this.inventory.items = restored as any;
                this.inventory.numberItems = this.inventory.items.length;
            }
        } catch {
            // ignore if run without permissions or file missing
        }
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
        console.log(this.colorize("Vous pouvez choisir trois équipe différente :").green);
        console.log(this.colorize("1- Un petit génie qui s'amuse").green);
        console.log(this.colorize("2- Une équipe de hackers clandestins qui ont besoin d'argent pour survivre dans un pays en crise").green);
        console.log(this.colorize("3- Un état dictatorial qui veut récupérer de l'argent").green);
        this.input = prompt(this.colorize("Votre choix ? : ").green) as string;
        switch (this.input) {
            case "1":
                this.infTeam.initTeamT = "team solo";
                this.ourTeam = this.infTeam.infoTeam
                break
            case "2":
                this.infTeam.initTeamA = "team pauvre/smart";
                this.ourTeam = this.infTeam.infoTeam
                break
            case "3":
                this.infTeam.initTeamR = "team rich/dumb";
                this.ourTeam = this.infTeam.infoTeam
                break
        }
    }

    chooseEntreprise(){
        //lancer un choix de cible
        let choice = false
        console.log(this.colorize("Vous pouvez choisir trois entreprise à attaquer différente :").green);
        console.log(this.colorize("1- Pare-Feuillage (Fleuriste)").green);
        console.log(this.colorize("2- L'Intérêt Brut ᶠᵒʳᶜᵉ (Banque)").green);
        console.log(this.colorize("3- Catcaclismisque (CAC40)").green);
        this.input = prompt(this.colorize("Votre choix ? : ").green) as string;
        switch (this.input) {
            case "1":
                this.infTeam.niv1 = "Pare-Feuillage";
                this.teamAdv = this.infTeam.teamAdv
                choice = true
                break
            case "2":
                this.infTeam.niv2 = "Intérêt Brut ᶠᵒʳᶜᵉ";
                this.teamAdv = this.infTeam.teamAdv
                choice = true
                break
            case "3":
                this.infTeam.niv3 = "Catcaclismisque";
                this.teamAdv = this.infTeam.teamAdv
                choice = true
                break
            default :
                if (!choice){
                    console.log(this.colorize("This entreprise is not a choice").yellow)
                }
        }
        if (choice){
            console.log(this.colorize("Your choice is great").bgGreen)
            this.fight()
        }
    }

    terminal() {
        while (true) {
            this.input = prompt(this.colorize("root@rootkit:~# ").white) as string;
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
        this.ourTeam.characterList[this.gameManager.generateRandomProba(this.ourTeam.characterList.length)].takeDamage(this.teamAdv.team.characterList[this.gameManager.generateRandomProba(this.teamAdv.team.characterList.length)].assault(this.teamAdv.team.objectList[0]))
    }

    oneRoundTeam() {

        console.log("---------------- YOUR ATTACKER -----------------")
        for (let i=0;i<this.ourTeam.characterList.length;i++){
            console.log(this.colorize(`${i+1}- ${this.ourTeam.characterList[i].name}`).white)
        }
        console.log("---------------------------------------------\n")
        this.inputAttacker = prompt(this.colorize("Choose an attacker : ").white) as string;

        for (let k=0;k<this.ourTeam.characterList.length;k++){
            if (String(k+1)===this.inputAttacker){
                console.log("---------------- ACTION -----------------")
                console.log(this.colorize("1- Attaquer").white)
                console.log(this.colorize("2- Soigner").white)
                console.log(this.colorize("3- Defendre").white)
                console.log("---------------------------------------------\n")
                const action = prompt(this.colorize("Choose an action: ").white) as string;

                if (action === "1") {
                    console.log("---------------- YOUR OPPONENT -----------------")
                    for (let x=0;x<this.teamAdv.team.characterList.length;x++){
                        console.log(this.colorize(`${x+1}- ${this.teamAdv.team.characterList[x].name}`).white)
                    }
                    console.log("---------------------------------------------\n")
                    this.inputOppo = prompt(this.colorize("Choose an opponent: ").white) as string;

                    for (let r=0;r<this.teamAdv.team.characterList.length;r++){
                        if (String(r+1)===this.inputOppo){
                            const virusItems = this.inventory.items.filter((invItem) => invItem.item.type === "virus")
                            if (virusItems.length === 0) {
                                const damage = this.ourTeam.characterList[k].assault()
                                const target = this.teamAdv.team.characterList[r]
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
                            const inputVirus = prompt(this.colorize("Choose a virus: ").white) as string;
                            for (let j=0;j<virusItems.length;j++){
                                if (String(j+1)===inputVirus){
                                    const selectedObject = virusItems[j].item
                                    const damage = this.ourTeam.characterList[k].assault(selectedObject)
                                    const target = this.teamAdv.team.characterList[r]
                                    const wasAlive = target.currHealth > 0
                                    target.takeDamage(damage)
                                    this.awardBountyIfDefeated(wasAlive, target)
                                    this.inventory.updateItem("-", selectedObject, 1)
                                    return
                                }
                            }
                            console.log(this.colorize("This virus does not exist").yellow)
                            return
                        }
                    }
                    console.log(this.colorize("This opponent does not exist").yellow)
                    return
                }

                if (action === "2") {
                    const healItems = this.inventory.items.filter((invItem) => invItem.item.type === "heal")
                    let selectedObject: (typeof healItems[number] | undefined)
                    if (healItems.length > 0) {
                        console.log("---------------- HEAL ITEMS -----------------")
                        for (let z=0;z<healItems.length;z++){
                            const invItem = healItems[z]
                            console.log(this.colorize(`${z+1}- ${invItem.item.name} x${invItem.quantity}`))
                        }
                        console.log("---------------------------------------------\n")
                        const inputHealItem = prompt(this.colorize("Choose a healing item (or press Enter to use basic heal): ").white) as string;
                        if (inputHealItem.trim() !== "") {
                            for (let j=0;j<healItems.length;j++){
                                if (String(j+1)===inputHealItem){
                                    selectedObject = healItems[j]
                                }
                            }
                            if (!selectedObject) {
                                console.log(this.colorize("This healing item does not exist").yellow)
                                return
                            }
                        }
                    }
                    console.log("---------------- HEAL TARGET -----------------")
                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                        console.log(this.colorize(`${h+1}- ${this.ourTeam.characterList[h].name}`).white)
                    }
                    console.log("---------------------------------------------\n")
                    const inputHeal = prompt(this.colorize("Choose an ally to heal: ").white) as string;
                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                        if (String(h+1)===inputHeal){
                            if (selectedObject) {
                                this.ourTeam.characterList[h].heal(selectedObject.item)
                                this.inventory.updateItem("-", selectedObject.item, 1)
                            } else {
                                this.ourTeam.characterList[h].heal()
                            }
                            return
                        }
                    }
                    console.log(this.colorize("This ally does not exist").yellow)
                    return
                }

                if (action === "3") {
                    const defItems = this.inventory.items.filter((invItem) => invItem.item.type === "def" || invItem.item.type === "shield")
                    let selectedObject: (typeof defItems[number] | undefined)
                    if (defItems.length > 0) {
                        console.log("---------------- DEFENSE ITEMS -----------------")
                        for (let z=0;z<defItems.length;z++){
                            const invItem = defItems[z]
                            console.log(this.colorize(`${z+1}- ${invItem.item.name} x${invItem.quantity}`))
                        }
                        console.log("---------------------------------------------\n")
                        const inputDefItem = prompt(this.colorize("Choose a defense item (or press Enter to use basic defense): ").white) as string;
                        if (inputDefItem.trim() !== "") {
                            for (let j=0;j<defItems.length;j++){
                                if (String(j+1)===inputDefItem){
                                    selectedObject = defItems[j]
                                }
                            }
                            if (!selectedObject) {
                                console.log(this.colorize("This defense item does not exist").yellow)
                                return
                            }
                        }
                    }
                    console.log("---------------- DEFENSE TARGET -----------------")
                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                        console.log(this.colorize(`${h+1}- ${this.ourTeam.characterList[h].name}`).white)
                    }
                    console.log("---------------------------------------------\n")
                    const inputDef = prompt(this.colorize("Choose an ally to defend: ").white) as string;
                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                        if (String(h+1)===inputDef){
                            if (selectedObject) {
                                this.ourTeam.characterList[h].fireWall(selectedObject.item)
                                this.inventory.updateItem("-", selectedObject.item, 1)
                            } else {
                                this.ourTeam.characterList[h].fireWall()
                            }
                            return
                        }
                    }
                    console.log(this.colorize("This ally does not exist").yellow)
                    return
                }

                console.log(this.colorize("This action does not exist").yellow)
                return
            }
        }
        console.log(this.colorize("This attacker does not exist").yellow)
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