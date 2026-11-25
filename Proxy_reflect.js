//Proxy acts as a middleman between our code and object
//Suppose we have an object which contains user name ,with the help of proxy we can track whenever the name of user is accessed or changed

let user={
    name:"Gautam",
    age:22,
    email:"gautam@gmail.com"
};

let userProxy= new Proxy(user,{
    set(target,property,value){
        if(property=="name"){
            console.log("Someone is trying to accessing");
        }
        
    }
})