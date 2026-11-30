//Iterable allows us to iterate elements one by one
//Symbol.iterator -  JS uses Symbol.iterator to make an object iterable

let greeting = ["Hello", "Hi", "Bye"];
let iterator= greeting[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

//Global Object

console.log(global);
console.log(Array.prototype);