//call() is a method which is used to execute the object wwith different functionality
//object name is passed as an argument using .call()

let user={
    name:"Gautam",
    Age:22,
    dept:"MCA"
};
*/
function details(name,Age){
    console.log(`User name is ${this.name} and his age is ${this.Age} and living in ${Mobile} ${TV}`);
}


details.call(user)

//Apply - is a method Argument passed as an array

details.apply(user,["one plus","VU"])

///Real time example
//In an E-commerce website there will be multiple customers So we don't have to create seperate function for each object
//Instead create common function and use apply() and call() to achieve reuseable code

//bind()

let user3={
    name:"Gautam",
    Gender:"Male"
};

function greet(){
    console.log("Hello  "+this.Gender);
}

let res=greet.bind(user3);
res();
