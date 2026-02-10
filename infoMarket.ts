import Objects from "./Object.ts"
export default class InfoMarket {
    
    private _item : Objects = new Objects(-1,"",0,"",0)


    public get item(){
        return this._item
    }

    public set virus1(Nom : string){
        this._item.id = 1
        this._item.name = Nom
        this._item.price = 15
        this._item.type = "virus"
        this._item.value = 30
    }

    public set virus2(Nom : string){
        this._item.id = 2
        this._item.name = Nom
        this._item.price = 25
        this._item.type = "virus"
        this._item.value = 40
    }

    public set virus3(Nom : string){
        this._item.id = 3
        this._item.name = Nom
        this._item.price = 35
        this._item.type = "virus"
        this._item.value = 60
    }

    public set heal1(Nom : string){
        this._item.id = 1
        this._item.name = Nom
        this._item.price = 15
        this._item.type = "heal"
        this._item.value = 30
    }

    public set heal2(Nom : string){
        this._item.id = 2
        this._item.name = Nom
        this._item.price = 25
        this._item.type = "heal"
        this._item.value = 40
    }

    public set heal3(Nom : string){
        this._item.id = 3
        this._item.name = Nom
        this._item.price = 35
        this._item.type = "heal"
        this._item.value = 60
    }

    public set def1(Nom : string){
        this._item.id = 1
        this._item.name = Nom
        this._item.price = 15
        this._item.type = "def"
        this._item.value = 30
    }

    public set def2(Nom : string){
        this._item.id = 2
        this._item.name = Nom
        this._item.price = 25
        this._item.type = "def"
        this._item.value = 40
    }

    public set def3(Nom : string){
        this._item.id = 3
        this._item.name = Nom
        this._item.price = 35
        this._item.type = "def"
        this._item.value = 60
    }

}