//Decorator is a wrapper function that adds extra functionality to an existing code without changing its original code

function login() {
    console.log("User logged in successfully");   //second execution
}

function decorator(func) {
    return function() {
        console.log("Login process started");      //executes first

        func();                        //calls login function

        console.log("Login process completed");    //paused statement will execute at last
    };
}

login = decorator(login);    //(login) - function is passed as an argument to parameter

login();   

//FORWARDING - means receiving arguments in one function and passing those same arguments to another function
function calculate(a, b) {
    console.log(a + b);
}

function wrapper(func, x, y) {
    func(x, y);
}

wrapper(calculate, 10, 20);

"use strict";
let user = {
    name: "Gautam"
};

function welcome() {
    console.log("Welcome " + this.name);
}
welcome.call(user);  //call - works on Object


let user2={
    name:"Gautam",
    age:22,
};

function details(city,gender){
    console.log("Hello ",this.name);
    console.log("Age: ", this.age);
    console.log("City: ", city);
    console.log("Gender: ",gender);
}

//details.call(user2,"Salem","Male");
//details.apply(user2,"Salem","Male");     //apply - works on array

let user = {
    name: "Gautam"
};

function welcome(city) {
    console.log("Welcome " +this.name + " from " + city);
}
welcome.call(user, "Salem");