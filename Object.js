//Object is a key and value pairs where we can store related properties instead of crreating it as seperate variables
//Objects
/*
const student={
    Name:"gautam",
    Age:22,
    Dept:"MCA"
};

//Access Keys
let keys=Object.keys(student);
console.log(keys);

//Access Values
let values=Object.values(student);
console.log(values);

//Entries
let entries=Object.entries(student);
console.log(entries);

//Dot Notation
console.log(student.Name);
//Bracket Notation
console.log(student["Name"]);


//Checks whether the property exists
console.log("Age" in student);


//Add new properties
student.department="MCA";
console.log(student);


//Delete properties
delete student.Dept;
console.log(student);


//Constructor is a function where we can create multiple objects with same structure
function student1(name, age){
    this.name=name;
    this.age=age;
}
const s1=new student1("Gautam",22)
const s2=new student1("Gokul",23);

console.log(s1);
console.log(s2);



//Optional Chaining is used to access an object's properties safely without any error even if the property is null or undefinerd
const student3={
    name:"Gautam",
    age:33
};
console.log(student3?.department);      //undefined
console.log(student3?.name);



 //Object Referenence(Assigning one object to another variable is known as Object Reference)
 const student={
    name:"Gautam",
    Age:22,
    dept:"MCA"
 }

 const student2=student;
 console.log(student2);
 console.log(student2.Name);

 student2.Name="Gokul";
 console.log(student2.Name);
 console.log(student.Name);    //student.Name is overrided when i replace name in student2's object



//Object Copying(Seperate object instead of sharing same refernce)
const student3={...student};
student3.Name="Sabeek";
console.log(student3.Name);
console.log(student.Name);



//Spread Operator is used for shallow copy but if the object has nested key and values, it wont work. So we use Deep copy
//Deep Copy
const student4={
    Name:"Hari",
    Address:{
        City:"salem",
        DoorNum:224,
    }
};

console.log(student4.Address.DoorNum);

//Using Spread Operaor
let student5={...student4};

student5.Name="Chandru"
console.log(student5.Name);

student5.Address.City="chennai";
console.log(student5);

console.log(student4.Address.City);  //student4's City also changed ,To overcome this we use Deep copy


//Deep Copy - Gives seperate copy with seperate reference
let student5 =structuredClone(student4);
student5.Address.DoorNum=444;
console.log(student5.Address.DoorNum);

console.log(student4.Address.DoorNum);

*/

//Garbage Collection
//Garbage collecyion uses mark and sweep 
//Mark - Identifies onject that can be still be reached from program roots
//Sweep - it reclaims memory occupied by the objects that were not marked as reachable

/*
let students={
    name:"Gokul",
    age:26,
    Profession:"Dancer"
}

let student1=students;
students=null;
//console.log(students.age);

console.log(student1.Profession);   //After changing students into Null and tries to displays the student1, it displays the property


//console.log(students.name); //Error Because values are Null
console.log(students?.name);  //Used optional chaining so undefined
 
*/
//Constructor Function - Constructure Function is a regular function which is used to create multiple objects by creating blueprint at once

function studentDemo(name,age,dept){
    this.name=name,
    this.age=age,
    this.dept=dept;

    this.display=function(){
        console.log("Name: "+this.name);
        console.log("Age: "+ this.age);
        console.log("Dept: "+this.dept);
    }
}

let student1=new studentDemo("Gautam",22,"MCA");
let student2=new studentDemo("Gokul",21,"MBA")

student1.display();
student2.display();

//Symbol Type is a primitive data type in JS that created unique values
//Even if tow symbols have same description, they are always different


let stockStatus=Symbol("status");
let offerStatus=Symbol("status");

let product={
    name:"Laptop",
    price:80000,
    [stockStatus]:"Available",
    [offerStatus]:"Discount"
}

//Object Primitive Conversion - converision of JS obejct into String
console.log(String(product));   //[Object,Object]
console.log(Number(product));   //NaN

console.log(product.toString());   //[Object,Object]
console.log(product.valueOf());    //Displays the entries of an Object

