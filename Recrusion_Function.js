//A Function call by itself is know as Recrussive Function
//Base Case is a condition that stops the recrussive calls and prevent infinit recrussion
//Recrussive case is the part of the function where it calls itself with a modified input to move closer to the base case
//Benefits - used in divide and conqueror algorithm, Tree and Graph traversal etc
/*
function printNum(num){
    if(num>5){
        return;
    }
    console.log(num);
    printNum(num+1);
}
printNum(1);


//print 5 to 1
function printNum1(num1){
    if(num1==0){
        return;
    }
    console.log(num1);
    printNum1(num1-1);
}
printNum1(5);
*/

//Factorial
function factorial(num2) {
  if (num2 == 0) {
    return 1;
  }
  return num2 * factorial(num2 - 1);
}
factorial(5);

//call stack is a javascript Mechanism and it is used to track the function calls, it follows Last In First Out(LIFO)

function first() {
  second();
  console.log("This is First function");
}
function second() {
    third()
  console.log("This is Second function");
}
function third() {
  console.log("This is Third function");
}
first();


//Call stack function (Real Application Example)
function buyProduct() {
    console.log("Buy Now clicked");
    checkLogin();
}
function checkLogin() {
    let isLoggedIn = true;
    if (isLoggedIn) {
        console.log("User logged in successfully");
        validateCart();
    } else {
        console.log("Please login first");
    }
}
function validateCart() {
    let cartItems = 1;
    if (cartItems > 0) {
        console.log("Cart validated");
        calculateTotal();
    } else {
        console.log("Cart is empty");
    }
}
function calculateTotal() {
    let price = 1000;
    let quantity = 2;

    let total = price * quantity;
    console.log("Total Amount:", total);
}
buyProduct();