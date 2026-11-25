//Prototypes - One Object can use the property's value of another Object
//Inheritence is a mechanism in Javascript Where one object can reuse the object's properties on another object

//SYNTAX - Object.setPrototypeOf(Object1,object2)
/*

//Using setPrototypeof keyword
let user1={
    name:"Gautam NM",
    age:22,
    Fname(){
        console.log(this.name);
    }
};

let User2={
    course:"MCA"
};

Object.setPrototypeOf(User2,user);
console.log(User2.course);
User2.Fname();



const parent={
    name:"alex",
    greet(){
        console.log("Hello this is parent object");
    }
};

const child=Object.create(parent);

child.sayHi = function(){
    console.log("Hi this is child");
}
child.greet();
child.sayHi();


*/
//Using Proto keyword
let animal={
    animalEats:true,
}
let rabbit={
    rabbitJumps:true,
}

rabbit.__proto__=animal;
console.log(rabbit.animalEats);
console.log(rabbit.rabbitJumps);



//Prototypal inheritence

//F.Prototype -- (REFER)
//Native Prototypes are built-in prototype objects provided by JS for its built-in Objects and Data types
//String Prototype - Its primitive dtype but to use that method Javascript hs temprorary wraped object
let str="Gautam";
console.log(str.toUpperCase()); //In this case it JavaScript provides prototype for String i.e String.prototype.toUpperCase
console.log(str.toLowerCase());
console.log(str.length);
console.log(str.includes("tam"));
console.log(str.startsWith("gau"));


//Array Prototype
let num=[12,34,40,67];
num.push(44);               //push array prototype
console.log(String.prototype.push);
console.log(Object.getPrototypeOf(num)==Array.prototype);  //true

//Object Prototype - Prototype for Object and it converts the object keys into string using toString()
let user={
    name:"Gautam"
}
console.log(user.toString());  //Object


//Object.getPrototypeOf() is a JS built-in JS method used to retrieve the prototype of an object
