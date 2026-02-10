import Character from "./Character.ts";
import { Entreprise } from "./Entreprise.ts";
import OurTeam from "./OurTeam.ts";
import Team from "./Team.ts";
import Objects from "./Object.ts";

export default class InfoTeam{

    private _team : OurTeam = new OurTeam([],0,[],0,0);
    private _teamAdv : Entreprise = new Entreprise(new Team([],0,[],0,0),0,"",0)

    public set initTeamT(Nom : string){
        const perso1 = new Character("Albert.E",80,75,70,"all",120);
        this._team.characterList.push(perso1);
        this._team.btcAmount = 200;
        this._team.inventoryWeight = 5;
    }

    public set initTeamA(Nom : string){
        const perso1 = new Character("Nicolas.M",85,40,55,"heal",110);
        const perso2 = new Character("Stan.G",45,85,60,"att",110);
        const perso3 = new Character("Pedro.D",55,55,40,"def",130);
        this._team.characterList.push(perso1,perso2,perso3);
        this._team.btcAmount = 100;
        this._team.inventoryWeight = 10;
    }

    public set initTeamR(Nom : string){
        const perso1 = new Character("Antoine.K",75,55,55,"heal",120);
        const perso2 = new Character("Didier.H",50,75,60,"att",120);
        const perso3 = new Character("Nassim.I",55,55,45,"def",130);
        const perso4 = new Character("Pachome.D",50,50,50,"def",120);
        const perso5 = new Character("Tiako.G",45,50,55,"def",110);
        this._team.characterList.push(perso1,perso2,perso3,perso4,perso5);
        this._team.btcAmount = 500;
        this._team.inventoryWeight = 20;
    }

    public get infoTeam(){
        return this._team
    }

    public set niv1(Nom : string){
        this._teamAdv.team.characterList = [];
        this._teamAdv.team.objectList = [];
        const perso1 = new Character("Huguette",25,30,20,"att",90);
        this._teamAdv.team.characterList.push(perso1);
        const arme = new Objects(100,"",-1,"virus",8)
        this._teamAdv.team.objectList.push(arme)
        this._teamAdv.team.btcAmount = 50;
        this._teamAdv.team.inventoryWeight = 5;
        this._teamAdv.difficulty = 1;
        this._teamAdv.name = Nom
        this._teamAdv.whereAttack = 23
    }

    public set niv2(Nom : string){
        this._teamAdv.team.characterList = [];
        this._teamAdv.team.objectList = [];
        const perso1 = new Character("Cathy",45,35,25,"def",110);
        const perso2 = new Character("André",60,25,35,"heal",100);
        const perso3 = new Character("Joe",35,60,45,"att",110);
        this._teamAdv.team.characterList.push(perso1,perso2,perso3);
        const arme = new Objects(100,"",-1,"virus",18)
        this._teamAdv.team.objectList.push(arme)
        this._teamAdv.team.btcAmount = 200;
        this._teamAdv.team.inventoryWeight = 5;
        this._teamAdv.difficulty = 5;
        this._teamAdv.name = Nom
        this._teamAdv.whereAttack = 8080
    }

    public set niv3(Nom : string){
        this._teamAdv.team.characterList = [];
        this._teamAdv.team.objectList = [];
        const perso1 = new Character("Nathalie",55,40,30,"def",120);
        const perso2 = new Character("André",70,35,45,"heal",115);
        const perso3 = new Character("C-Olivier",45,70,55,"att",120);
        const perso4 = new Character("DG-Fiona",60,75,80,"att",130);
        const perso5 = new Character("Anonym",55,80,65,"att",125);
        this._teamAdv.team.characterList.push(perso1,perso2,perso3,perso4,perso5);
        const arme = new Objects(100,"",-1,"virus",28)
        this._teamAdv.team.objectList.push(arme)
        this._teamAdv.team.btcAmount = 2000;
        this._teamAdv.team.inventoryWeight = 5;
        this._teamAdv.difficulty = 10;
        this._teamAdv.name = Nom
        this._teamAdv.whereAttack = 9114
    }

    public get teamAdv(){
        return this._teamAdv
    }
}