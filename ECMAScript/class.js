class Student{
    constructor(name,age,dept){
        this.myname = name;
        this.myage = age;
        this.mydept = dept;
    }
    //instance method
    biodata(){
        return `Hi i am a class method ${this.name}. I am ${this.myage} and ${this.myage}`
    }
}
class Player extends Student{
    constructor(name,age,cls,game){
        super(name,age,cls,game);
        this.mygame=game
    }
    play_biodata(){
        return `${super.biodata()} . my fav game is ${this.maygame}`
    }
}
// let obj1 = new Student('manisha',26,'ece')
// let obj2 = new Student('das',25,'it')

let obj1 = new Player('manisha',26,'ece','football')
//let obj2 = new Player('das',25,'it')

// creating a object using a new key word where obj2 is the object
// obj1.biodata();
// obj2.biodata()
console.log(obj1.play_biodata())