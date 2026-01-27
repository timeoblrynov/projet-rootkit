export class Game {
    colorize = (...args: any) => ({
        black: `\x1b[30m${args.join(" ")}`,
        red: `\x1b[31m${args.join(" ")}`,
        blue: `\x1b[34m${args.join(" ")}`,
        white: `\x1b[37m${args.join(" ")}`,
        green: `\x1b[32m${args.join(" ")}`,
        bgRed: `\x1b[41m${args.join(" ")}\x1b[0m`,
        bgBlue: `\x1b[44m${args.join(" ")}\x1b[0m`,
        bgGreen: `\x1b[42m${args.join(" ")}\x1b[0m`,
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
        Welcome to your hacker interface, you can do what you want if you have money !!!
        But becarfule we're watching you :)

        ls or l :
        Usage: ls [OPTION]... [FILE]...
        Display information about FILES (in the current directory by default).

        clear or cls :
        Usage: clear [options]
    `;


    start() {
        console.log(this.colorize(this.startText).red)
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
                default:
                    console.log(this.colorize(`${this.input} : command not found`).black)

            }
        }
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

const gameOne = new Game()
gameOne.start()
gameOne.terminal()