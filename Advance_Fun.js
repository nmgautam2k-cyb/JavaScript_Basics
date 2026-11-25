//NFE - Named functional expression is a expressio where named function is declared to a variable, varibale is used to call and pass argument 
//where function name is used for when function calls by itself


let user = function details(n){
    if(n==0){
        return 0;
    }

    return details(n-1)+1;
}
console.log(user(20));


//new Function - is a way to create JS function dynamically using a string containing parameters and function body

let add=new Function("a","b", "return a+b");
console.log(add(20,10));

//Real World Application(calculating price and quantity)
let operation=new Function("price","quantity","return price*quantity")
console.log(operation(1000,20));