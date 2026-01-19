export class Object{

    price : number;

    constructor (price : number = 0){
        this.price = price
    }

    use = () : boolean =>{
        //function directed by sub-class
        return true
    }
}