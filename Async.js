//Synchronous - means one operation executes first and the next operation waits until it finishes
//Asynchronous - means JS executes another code while waiting for an operation to complete
/*
function loginUser(callback) {

    console.log("Checking login credentials...");

    setTimeout(() => {

        console.log("Login successful");

        callback();

    }, 3000);
}

function dashboard() {
    console.log("Welcome to Dashboard");
}

loginUser(dashboard);


//Another Example

function getProducts(callback){

    setTimeout(()=>{
        let products=["Shirts","Pant","Shoes"];

        callback(products);
    },3000)
}

function displayProducts(products){
    console.log(products)
}

getProducts(displayProducts);
*/


//Task

const Myname=(name)=>{
    console.log(`Hello Im ${name}`)
}

Myname("Gautam")
