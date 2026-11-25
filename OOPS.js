/*
class student {
  constructor(name, age) {
    //constructor is a special object it automatically executes when we create an Object
    this.name = name;
    this.age = age;
  }
  display() {
    console.log("Name:" + this.name);
    console.log("Age: " + this.age);
  }
}

let s1 = new student("Gautam", 23);
let s2 = new student("Gokul", 26);
let s3 = new student("Sabeek", 22);
let s4 = new student("Fawas", 22);

s1.display();
s4.display();

//Class Inheritence - Class inheritence allows one class to reuse the properties and methods of another class

class Employee {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  display() {
    console.log("Name " + this.name);
    console.log(this.age);
  }
}
class Developer extends Employee {
  writeCode() {
    console.log(this.name + " is developing UI");
  }
}

let dev = new Developer("Gautam", 23);
dev.display();
dev.writeCode();

//Inheritence
class customer {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  display() {
    console.log("Name: " + this.name + "Email: " + this.email+ "Role: "+this.role);
  }
}

class admin extends customer {
  constructor(name, email, role) {
    super(name, email);
    this.role = role;
  }
  display() {
    console.log("Name: " + this.name + "Email: " + this.email+ "Role: "+this.role);
  }
}

let admin1 = new admin("Gautam","nmgautam@gmail.com","Admin");
let custome1=new customer("Gokul","Gokul@123","customer");

admin1.display();
customer1.display()

//Static properties and methods - we use static keyword in properties and in methods 
//we don't want to create seperate object for them we can directly call it with className

class Employee{
  static company="KT Telematics"

  static displayCompany(){
    console.log(Employee.company);
  }
}
Employee.displayCompany();          //Directly can call the method without creating an Object


//Private and Protected Properties and Methods
//'#' symbol is used, it can be accessed only inside the class where it is declared

class bankAcc{
  #balance=5000;

  constructor(accHolder){
    this.accHolder=accHolder;
  }
  #displayBalance(){
    console.log("Balance: "+this.#balance);
  }
  checkBalance(){
    this.#displayBalance();
  }

  deposit(amount){
    this.#balance+=amount;
    console.log("Deposited amount"+amount);
   
  }
}

let acc1=new bankAcc("Gautam");

acc1.deposit(2000);
acc1.checkBalance();
console.log(acc1.#balance);     //Error can't access this from outside


//Protected - In private child class has not permit to access parent properties
//In protected it has permit to access parent's properties from child

class Employee{
  _salary=4000;
}

class Developer extends Employee{
  display(){
    console.log("Salary: "+ this._salary);   //Can access from child
  }
}
let dev=new Developer();
dev.display();

//Extended Inbuilt classes - these are the inbuilt classes of JS where we can extend with exisiting created classes
//Array, Error, Date, Map, Set, RegExp
class InsufficientBal extends Error{
  constructor(message){
    super(message);
    this.name="Insufficient Balance Error";
  }
}
let error = new InsufficientBal("Insufficient Balance");
console.log(error.name);
console.log(error.message);

*/
class CustomDate extends Date {
  isWeekend() {
    let day = this.getDay();
    return day === 0 || day === 6;
  }
}
let today = new CustomDate("2026-11-22");

console.log(today.getFullYear());
console.log(today.isWeekend());

//Instance of - is an operator used to check whether an object belongs to a particular class or constructor.
//returns only True or False

class user {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

let user1 = new user("Gautam", 22);
let user2 = new user("Gokul", 26);

console.log(user1 instanceof user); //True Because user1 is instance of user
console.log(user2 instanceof Object); // True because user2 type is object
console.log(user1 instanceof Array); //False its not an array
console.log(typeof user2);

//Example2  -  Instance of Operator
class Employee {}

class Developer extends Employee {
  writeCode() {
    console.log("Developer writes code");
  }
}
class Designer extends Employee {
  DesignUI() {
    console.log("Designer Designed UI");
  }
}

let emp1=new Developer();
let emp2=new Designer();

if(emp1 instanceof Developer){
  emp1.writeCode();
}
if(emp2 instanceof Designer){
  emp2.DesignUI();
}

//Mixin - is a technique in JS which is used to share common methods between multiple classes without using inheritence (extends)

let mixin={
  display(){
    console.log("Name: "+this.name);
    console.log("Age: "+this.age);
  }
};
class Student{
  constructor(name,age){
    this.name=name;
    this.age=age;
  }
}

class teacher{
  constructor(name,age){
    this.name=name;
    this.age=age;
  }
}

Object.assign(Student.prototype,mixin);
Object.assign(teacher.prototype,mixin);

let student1=new Student("Gautam",22);
let teacher1=new teacher("Sabeek",22);

student1.display();
teacher1.display();
