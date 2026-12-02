/*function fun(){
    console.log(this);
    
}
fun();

const greet=
{
    name:"saniya",
    fun: function()
    {
        console.log(this);
        
    }
};
greet.fun();


//construtor
function Student(name, age, skill){
    this.name=name;
    this.age=age;
    this.skill=skill;

    Student.prototype.introduce = function(){
        console.log(`hiiii i am ${this.name}, my ${this.age} is my age`);
        console.log(`i am learning ${this.skill} skill`);
        

    }
}
const s1 = new Student("Saniya", 22, "JAVASCRIPT");
const s2 = new Student("hiiiii", 23, "hjhkjkjlkj");
console.log(s1.name, s1.skill);
s1.introduce();
console.log(s2.name, s2.skill);
s2.introduce();*/
 


//using classes

class Student
{
    constructor(name, age, skill){
    this.name=name;
    this.age=age;
    this.skill=skill;
    }

    introduce(){
        console.log(`hiiii i am ${this.name}, my ${this.age} is my age`);
        console.log(`i am learning ${this.skill} skill`);
        

    }
}
const s1 = new Student("Saniya", 22, "JAVASCRIPT");
const s2 = new Student("hiiiii", 23, "JAVA");
console.log(s1.name, s1.skill);
s1.introduce();





