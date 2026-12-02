//ENCAPSULATION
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

//GETTER    it will return salary
get salary()               
{
    return this.#salary;
  
}


//SETTER   will  set the NEW salary 
set salary(newsalary)
{
   this.#salary = newsalary;
}

getDetails()
{
console.log(`${this.name}, || ${this.department}, || ${this.#salary}`);

}
}

const e1=new Employee("Saniya", "IT", 7500000000);
console.log(e1);
console.log(e1.salary);    //directly call to getter function which is up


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









