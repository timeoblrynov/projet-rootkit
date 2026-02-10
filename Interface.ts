// deno-lint-ignore-file no-fallthrough no-cond-assign
import { log } from "node:console";
import OurTeam from "./OurTeam.ts";
import Team from "./Team.ts";
import InfoTeam from "./infoTeam.ts";
import InfoMarket from "./infoMarket.ts";
import { Entreprise } from "./Entreprise.ts";
import { stringify } from "node:querystring";
import { GameManager } from "./GameManager.ts";

export default class Game {

    ourTeam : Team = new Team([],0,[],0,0);
    teamAdv : Entreprise = new Entreprise(new Team([],0,[],0,0),0,"",0);
    infTeam : InfoTeam = new InfoTeam;
    infItem : InfoMarket = new InfoMarket;

    colorize = (...args: any) => ({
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

    startText: string = `  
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

    input = "";
    inputAttacker = ""
    inputVirus = "";
    inputOppo = ""
    inputItems = "";
    targetVirus = "";
    targetItems = "";
    gameManager = new GameManager(10,10000)

    help = `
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
        console.clear()
        console.log(this.colorize("Welcome to your attack interface !\n").bgRed)


        console.log("---------------- YOUR ATTACKER -----------------")
        for (let i=0;i<this.ourTeam.characterList.length;i++){
            console.log(this.colorize(`${i+1}- ${this.ourTeam.characterList[i].name}`).white)
        }
        console.log("---------------------------------------------\n")
        this.inputAttacker = prompt(this.colorize("Choose an attacker : ").white) as string;

        for (let k=0;k<this.ourTeam.characterList.length;k++){
            if (String(k+1)===this.inputAttacker){

                console.log("---------------- YOUR OPPONENT -----------------")
                for (let x=0;x<this.teamAdv.team.characterList.length;x++){
                    console.log("a")
                    console.log(this.colorize(`${x+1}- ${this.teamAdv.team.characterList[x].name}`).white)
                }
                    console.log("---------------------------------------------\n")
                this.inputOppo = prompt(this.colorize("Choose an opponent: ").white) as string;

                for (let r=0;r<this.teamAdv.team.characterList.length;r++){
                    if (String(r+1)===this.inputOppo){
                        if (this.ourTeam.objectList.length === 0) {
                            const damage = this.ourTeam.characterList[k].assault()
                            this.teamAdv.team.characterList[r].takeDamage(damage)
                            return
                        }
                        
                        console.log("---------------- YOUR INVENTORY -----------------")
                        for (let z=0;z<this.ourTeam.objectList.length;z++){
                            console.log(this.colorize(`${z+1}- ${this.ourTeam.objectList[z]}`))
                        }
                        console.log("---------------------------------------------\n")
                        this.inputVirus = prompt(this.colorize("Choose an object to attack, heal or defend: ").white) as string;


                        for (let j=0;j<this.ourTeam.objectList.length;j++){
                            if (String(j+1)===this.inputVirus){
                                const selectedObject = this.ourTeam.objectList[j]
                                if (selectedObject.type === "heal") {
                                    console.log("---------------- HEAL TARGET -----------------")
                                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                                        console.log(this.colorize(`${h+1}- ${this.ourTeam.characterList[h].name}`).white)
                                    }
                                    console.log("---------------------------------------------\n")
                                    const inputHeal = prompt(this.colorize("Choose an ally to heal: ").white) as string;
                                    for (let h=0;h<this.ourTeam.characterList.length;h++){
                                        if (String(h+1)===inputHeal){
                                            this.ourTeam.characterList[h].heal(selectedObject)
                                            return
                                        }
                                    }
                                    console.log(this.colorize("This ally does not exist").yellow)
                                    return
                                }
                                const damage = this.ourTeam.characterList[k].assault(selectedObject)
                                this.teamAdv.team.characterList[r].takeDamage(damage)
                                return
                            }
                        break
                        }
                    }
                }
                break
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
        // Ajouter la fonction d'Aymeric a la place de mon code que j'ai mis environ une 20 aine de minutes a coder, meme si je me sens un peu triste a l'idée mon travail ne sera pas entierement exploité je suis convaincue que tout cela contribura au developpement du projet.
        console.clear()
        console.log("\n---------------- DARKWEB ---------------")
        // Récupérer les objets du darkweb
        console.log("---------------------------------------------\n")
        console.log("[1] : Objet 1")
        console.log("[2] : Objet 2")
        console.log("[0] : Exit \n")
        this.targetItems = prompt(this.colorize("Choose a items : ").white) as string;
        switch (this.inputItems) {
            case "1":
                console.log(`Items : ${this.targetItems}`)
                break;
            case "2":
                console.log(`Items : ${this.targetItems}`)
                break;
            case "0":
                this.terminal()
                break;
            default:
                console.log(this.colorize(`[ERROR] : You have to choose an item !`).black)
        }
    }

    progression(Health : number, isEnemy : boolean) {
        let progress = 0
        let progressBarre = ""
        console.log("YOUR LIFE : ")
        while(100 !== progress) {
            if (Health>progress){
                progressBarre += "■"
            } else{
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
