//Unicode is a universal character encoding standard that assigns a unique code point to characters from different language and symbol system
//Every Unicode character has Unicode points, UTF-8 and UTF-16 are the encoding format used to represent those code points
//can use all languages, Vast range of charaacters, emojis are accepted
//unicode is implemented on many application some of them are whatsapp,instagram,Database etc
//Modern programming languages supports unicode automatically

/*
let a = "😂";
console.log(a);       //accepted
console.log(a.codePointAt(0));    //unicodePoints

//String internals
//String is a group or sequence of character enclosed in quotees
//Strings are immutable

//How string stores internally 
//JS usesUTF-16 code units to represent Strings(16 bit value) 2 bytes

let name ="t"
console.log(name.charCodeAt(0));    //116 (Unicode)

//WeakRef and FinalizationRegistry - these are the advance memory management and garbagee collection
//Garbage Collector - when there is no longer reachable, JS garbage collector can remove it and reclaims its memory. 
//weakRef - creates weak reference to the original object
//provides weakAccess,it does not keep the object alive and it does not prevent it from garbage collector. At anytime it will be collected and it will become undefined

let user={
    name:"Gautam",
    age:22
};
 

let cache= new WeakRef(user);
user=null;

function getUser(){
    let exists=cache.deref();
    if(exists){
        console.log(`User Found ${exists.name}`);
    }
    else{
        console.log("User is not found");
    }
}

getUser();

*/


//FinalizationRegistry - is a built-in class of JS it allow us to execute a callback when an object is garbage collected. 
//it helps us to notify us when Object is removed from memory

let registry = new FinalizationRegistry((message) => {
    console.log(message);
});

function createUser() {
    let user2 = {
        name: "Gokul",
        Profession: "dancer"
    };

    registry.register(user2, "User Object was collected");
}

createUser();

console.log("Function Executed Successfully");