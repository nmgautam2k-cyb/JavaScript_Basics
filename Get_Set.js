//Getter (get) - Used to retrive a property's Value
//Setter (set) - Used to assign or update property's value
/*
//get()
let user={
    firstName:"Gautam",

    get name(){
        return this.firstName;
    }
};

console.log(user.name);
*/
//set and get - Age Validation
let user={
    age:22,

    get GetAge(){
        return this.age;
    },

    set SetAge(newAge){
        if(newAge>0){
            this.age=newAge;
        }
        else{
            console.log("Invalid age")
        }
    }
};
user.age=25;
console.log(user.GetAge);
user.age=-5;
console.log(user.SetAge);


//Normally we access the properties in the object directly we use get and set method to retrive and set details

let user2={
    name:"Gautam",

    get details(){
        return this.name;
    }
}

console.log(user2.details);

let user3={
    name:"Sabeek",

    set details(values){
        this.name=values;
    }
}
user3.details="Gokul";    //name is set and overrided previous name
console.log(user3.name);