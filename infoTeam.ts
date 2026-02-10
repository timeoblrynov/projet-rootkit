import Character from "./Character.ts";
import { Entreprise } from "./Entreprise.ts";
import OurTeam from "./OurTeam.ts";
import Team from "./Team.ts";

export default class InfoTeam{

    private _team : OurTeam = new OurTeam([],0,[],0,0);
    private _teamAdv : Entreprise = new Entreprise(new Team([],0,[],0,0),0,"",0) 

    public set initTeamT(Nom : string){
        const perso1 = new Character("Albert.E",90,85,20,"all",100);
        this._team.characterList.push(perso1);
        this._team.btcAmount = 200;
        this._team.inventoryWeight = 5;
    }

    public set initTeamA(Nom : string){
        const perso1 = new Character("Nicolas.M",65,85,80,"heal",100);
        const perso2 = new Character("Stan.G",70,85,60,"att",100);
        const perso3 = new Character("Pedro.D",60,85,20,"def",100);
        this._team.characterList.push(perso1,perso2,perso3);
        this._team.btcAmount = 100;
        this._team.inventoryWeight = 10;
    }

    public set initTeamR(Nom : string){
        const perso1 = new Character("Antoine.K",65,85,80,"heal",100);
        const perso2 = new Character("Didier.H",70,85,60,"att",100);
        const perso3 = new Character("Nassim.I",60,85,20,"def",100);
        const perso4 = new Character("Pachome.D",60,85,20,"def",100);
        const perso5 = new Character("Tiako.G",60,85,20,"def",100);
        this._team.characterList.push(perso1,perso2,perso3,perso4,perso5);
        this._team.btcAmount = 500;
        this._team.inventoryWeight = 20;
    }

    public get infoTeam(){
        return this._team
    }

    public set niv1(Nom : string){
        const perso1 = new Character("Huguette",10,20,10,"att",100);
        this._teamAdv.team.characterList.push(perso1);
        this._teamAdv.team.btcAmount = 50;
        this._teamAdv.team.inventoryWeight = 5;
        this._teamAdv.difficulty = 1;
        this._teamAdv.name = Nom
        this._teamAdv.whereAttack = 23
    }

    public set niv2(Nom : string){
        const perso1 = new Character("Cathy",40,20,10,"def",100);
        const perso2 = new Character("André",20,30,30,"heal",100);
        const perso3 = new Character("Joe",50,50,50,"att",100);
        this._teamAdv.team.characterList.push(perso1,perso2,perso3);
        this._teamAdv.team.btcAmount = 200;
        this._teamAdv.team.inventoryWeight = 5;
        this._teamAdv.difficulty = 5;
        this._teamAdv.name = Nom
        this._teamAdv.whereAttack = 8080
    }

    public set niv3(Nom : string){
        const perso1 = new Character("Nathalie",40,20,10,"def",100);
        const perso2 = new Character("André",20,30,30,"heal",100);
        const perso3 = new Character("C-Olivier",50,50,50,"att",100);
        const perso4 = new Character("DG-Fiona",70,50,80,"att",100);
        const perso5 = new Character("Anonym",50,80,60,"att",100);
        this._teamAdv.team.characterList.push(perso1,perso2,perso3,perso4,perso5);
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