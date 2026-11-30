//eval() allows us to pass code as string and execute it
//why we won't use eval - it can make code harder to maintain and debug
//JSON.parse() is considered as safer alternatives for JSON data
/*
let c="console.log('Hello im gautam')";
eval(c);

let a=120,b=20;
let add=eval("a+b");     //passing code as string.
console.log(add);
*/
/*
//Currying in JS
//Currying is a technique in JS where we transform a function that takes multiple arguments into a sequence of function, Each taking one argument at a time.  
//Instead of passing all arguments at once, we pass one argument at a time using nested functions.  

function add1(a){
    return function(b){
        return function(c){
            return a+b+c;
        };
    };
}
console.log(add1(10)(20)(30));

//Payment system - Real time application example
//Avoid repeatation, Flexibility, Maintainability, Code reuseability

function payment(method){
    return function(amount){
        return function(customer){
            console.log(`${customer} paid rupees ${amount} using ${method}`);
        }
    }
}
let Upi=payment("Net Banking");
let Upi1=payment("cash on delivery");
Upi(2000)("Gokul");
Upi(20000)("Fawas");               //avoid repeaded netbanking, the Netbanking used only one for all
Upi1(10000)("sabeek");

//BigInt is a JS dtype used to store and perform caluculations with larger integer that exceed the safe integer limit of the Number type
//Number type can safely represent only upto 2^{53}-1 = 9007199254740991
//this problem is console.log(9007199254740992 === 9007199254740993); - Output -true.
// Method 1 - add n at the end creates BigInt
//Method 2 - let a = BigInt("990039493034444");

//without BigInt
let a1=9084433234441235;
let b1=9084433234441236;
console.log(a1===b1);       //true - output is wrong


let a=9084433234441235n;
let b=BigInt(9084433234441236);
console.log(a);
console.log(a===b);

//Unicode Transformation Format - JavaScript uses UTF-16

*/

