class Employee{
    name;        
    department;
    #salary;         //private variable # should use 

constructor(name, department, salary)           //constructor sets initial values for my variables
{
    this.name = name;
    this.department = department;
    this.#salary = salary;
}
}
class developer extends Employee{    //every class CONSTRUCTOR  should be there
    constructor(name, salary, language)     //in a child class constructor first call is super call always
    {                                        //developer have diff values in constructor             
        super(name, "Engineering", salary );   //same like parent constructor we should pass in super parameteres
        this.language = language;
    }
    coding()
    {
        console.log(`hiii i am ${this.name} developer in ${this.language}`);
        
    }

}
const d1= new developer("saniyaTalikoti", 900000, "JAVASCRIPT");
console.log(d1.getDetails());
