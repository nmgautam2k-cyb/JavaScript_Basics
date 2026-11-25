//Object properties - Object stores key and value , and this pair is known as Properties
//Object Config.  - We can modify,add,delete properties right, these config helps not to update,delete or access the property
//Object.defineProperty(), Object.defineProperties, Object.getOwnPropertyDescriptor(), Object.getOwnPropertyDescriptors()
//Three Flags 
//writable - if true we can overide the value with another
//enumerable - prevents the property from appearing in Object.keys() and for in loop 
//configurable - controls whether we can delete propery or change
/*

let bio ={
    name:"Gautam",
    age:22
};
bio.age=21;
console.log(bio.age);   // 22 is overrided by 21 


//using object config
let user={
    name:"Gautam",
};
Object.defineProperty(user,"age",{
    value:22,
    writable:false
})

user.age=25;         //Not overridden by 25
console.log(user.age);

user.name="Gokul";   //overrided
console.log(user.name);
*/

//Multiple key and value
let student={
    name:"Gautam",
};

Object.defineProperty(student,"Dept",{
    value:"MCA",
    writable:false,                 //writable is a flag which prevents replacement
    configurable:false              //configurable is a one of the flag, it prevents deletion
});

Object.defineProperty(student,"city",{
    value:"salem",
    writable:false,
    enumerable:false             //when we use Object.keys to display keys , it shows only the property which we created on object and it dont shows that we added through Object.defineProperty, To display that enumerable:true
});
Object.defineProperty(student,"Address",{
    value:"JJ Nagar",
    writable:true             //true so it will be overridded
});

console.log(Object.keys(student));
console.log(student);
console.log(student.city);
/*
student.Address="Kitchipalayam"
console.log(student.Address);

let stu1={ };

Object.defineProperties(stu1,{
    name:{
        value:"Gautam",
        writable:true
    },
    Age:{
        value:22,
        writable:false
    },
    dept:{
        value:"Master of Computer Applications",
        writable:true
    }
})

console.log(stu1.name);
stu1.age=23;
console.log(stu1.Age);

//Object.getOwnPropertyDescriptor() is helps to check flags written. //output flags
console.log(Object.getOwnPropertyDescriptor(stu1,"dept"));

//Object.getOwnPropertyDescriptors() is helps to check flags written on all properties
console.log(Object.getOwnPropertyDescriptors(stu1));

*/