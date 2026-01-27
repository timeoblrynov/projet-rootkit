export class Game {
    colorize = (...args: any) => ({
        black: `\x1b[30m${args.join(" ")}`,
        red: `\x1b[31m${args.join(" ")}`,
        blue: `\x1b[34m${args.join(" ")}`,
        white: `\x1b[37m${args.join(" ")}`,
        bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
        bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
    });

    startText: string = `  
        --------------------------------------------------------------------

        '########:::'#######:::'#######::'########:'##:::'##:'####:'########:
        ##.... ##:'##.... ##:'##.... ##:... ##..:: ##::'##::. ##::... ##..::
        ##:::: ##: ##:::: ##: ##:::: ##:::: ##:::: ##:'##:::: ##::::: ##::::
        ########:: ##:::: ##: ##:::: ##:::: ##:::: #####::::: ##::::: ##::::
        ##.. ##::: ##:::: ##: ##:::: ##:::: ##:::: ##. ##:::: ##::::: ##::::
        ##::. ##:: ##:::: ##: ##:::: ##:::: ##:::: ##:. ##::: ##::::: ##::::
        ##:::. ##:. #######::. #######::::: ##:::: ##::. ##:'####:::: ##::::
        ..:::::..:::.......::::.......::::::..:::::..::::..::....:::::..:::::
                                                                                                                                    
        01001001  01100001 01101101  01101110 01101111 01110100  01100001 ---
        01110100 01100101 01100001 00101101 01110000 01101111 01110100 ------

    `;

    input = "";

    help = `
        ls : Utilisation : ls [OPTION]... [FICHIER]...
        Afficher des renseignements sur les FICHIERs (du répertoire actuel par défaut).

        
    
    `;


    start() {
        console.log(this.colorize(this.startText).red)
    }

    terminal() {
        while (true) {
            this.input = prompt(this.colorize("root@rootkit:~# ").white) as string;
            switch (this.input) {
                case "ls":
                    console.log(this.colorize("help.txt").black)
                    break;
                case "help":
                    console.log(this.colorize(this.help).black)
                    break;
                case "c":

                default:
                    console.log(this.colorize(`${this.input} : command not found`).black)

            }
        }
    }

    dead() {
        console.log("You are dead, your bad :(")
    }

    lose() {
        console.log("You lose, your bad :(")
    }

    win() {
        console.log("You win, you are very strong :)")
    }
}

const gameOne = new Game()
gameOne.start()
gameOne.terminal()