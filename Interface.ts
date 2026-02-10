import { log } from "node:console";

export default class Game {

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
    inputVirus = " ";
    inputItems = "";
    targetVirus = "";
    targetItems = "";

    help = `
        Welcome to your hacker interface, you can do what you want if you have money !!!
        But becarfule we're watching you :)

        ls or l :
        Usage: ls [OPTION]... [FILE]...
        Display information about FILES (in the current directory by default).

        help :
        Usage: View all the controls

        clear or cls :
        Usage: clear [options]

        virus :
        Usage: Enter in your virus interface to attack a target

        exit :
        Usage: Exit the game

        status :
        Usage: Watch the game status

        darkweb : 
        Usage: Enter in the darweb to buy somethings 
    `;


    start() {
        console.log(this.colorize(this.startText).red)
    }

    chooseTeam(){
        console.log("Vous pouvez choisir trois équipe différente :")
        console.log("1- Un petit génie qui s'amuse")
        console.log("2- Une équipe de hackers clandestins qui ont besoin d'argent pour survivre dans un pays en crise")
        console.log("3- Un état dictatorial qui veut récupérer de l'argent")
    }

    terminal() {
        while (true) {
            this.input = prompt(this.colorize("root@rootkit:~# ").white) as string;
            switch (this.input) {
                case "l":
                case "ls":
                    console.log(this.colorize("help.txt").black)
                    break;
                case "help":
                    console.log(this.colorize(this.help).white)
                    break;
                case "cls":
                case "clear":
                    console.clear()
                    break;
                case "virus":
                    this.virusOn()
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

    virusOn() {
        console.clear()
        console.log(this.colorize("Welcome to your virus interface !\n").bgRed)
        console.log("---------------- YOUR VIRUS -----------------")
        // Récuperer les virus
        console.log("---------------------------------------------\n")
        console.log("[1] : Virus 1")
        console.log("[2] : Virus 2")
        console.log("[0] : Exit \n")
        this.inputVirus = prompt(this.colorize("Choose a virus : ").white) as string;
        switch (this.inputVirus) {
            case "1":
                this.targetVirusOn()
                console.clear()
                break;
            case "2":
                this.targetVirusOn()
                console.clear()
                break;
            case "0":
                this.terminal()
                break;
            default:
                console.log(this.colorize(`[ERROR] : You have to choose a virus !`).black)

        }
    }

    targetVirusOn() {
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
    }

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
