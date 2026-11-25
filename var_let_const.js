/*
//Global varible
var a = 10;
let b = 20;
const c = 30;

function user() {
  console.log(a);
  console.log(b);
  console.log(c);
}
console.log(a);
console.log(b);
console.log(c);

user();

//Reassigning and Redeclaration

var a1=20;
let b1=30;
const c1=40;

var a1=40   //redeclare
a1=30       //reassign
console.log(a1)

//let
b1=40;      //reassign in let
console.log(b1);

//const
c1=50;
console.log(c1);      //Cannot be reassign and redeclare

*/
//GLOBAL OBJECT
//Global object is an object provided by JS environment.it contains built-in function,properties,API that can be accessed globally
//it provides functionality that we can use without creating object
//Browser -> window, Node.js -> global

console.log(global);
