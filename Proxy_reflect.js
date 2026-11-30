//Proxy acts as a middleman between our code and object
//Suppose we have an object which contains user name ,with the help of proxy we can track whenever the name of user is accessed or changed
//get - intercepts with property and displays notification, set() - intercepts property modification and can validate or update the value
let user={
    name:"Gautam",
    age:22,
    email:"gautam@gmail.com"
};

let userProxy= new Proxy(user,{
    get(target,property){               //user - original object, Handler - object containing proxy traps(get, set etc)
        if(property=="name"){
            console.log("Someone is trying to accessing");
        }
        if(property == "age"){
            console.log("Someone is acccessing age")
        }
        if(property == "email"){
            console.log("someone is accessing email");
        }
        return target[property];
        
    },
    set(target,property,value){

        if(property =="name" && value.length<3){
            console.log("Invalid name");
            return true;
        }
        
        if(property === 'age' && value<18){
            console.log("Invalid age");
            return true;
        
        }
        console.log(`${property} updated successfully`);
        target[property]=value;
        return true;
    }
});

console.log(userProxy.name);
userProxy.age = 14;
userProxy.age=25;

console.log(userProxy.age);

//Reflect - is a built js object that provides methods to perform operations on objects. 
//reflect.get(), reflect.set(), reflect.has(), reflect.deleteProperty
let user2= {
    name: "Gautam",
    age: 22
};

// Access property
console.log(Reflect.get(user2, "name"));

// Update property
Reflect.set(user2, "age", 23);

// Delete property
Reflect.deleteProperty(user2, "age");
