
//Promise API - it provides built-in static methods that helps us to handle multiple promises and manage asynchronous operations
//Promise.all() accepts multiple promises and waits until all promises are fullfilled

/*
let payment=false;
let order=Promise.resolve("Order Placed");
payment = new Promise((resolve,reject)=>{
    if(payment){
        resolve("payment successfull");
    }
    else{
        reject("Payment Failed");
    }
})
let delivery=Promise.resolve("Delivery Successfull");

Promise.all([order,payment,delivery])
    .then((result)=>{
        console.log(result);
    })
    .catch((error)=>{
        console.log(error);
    })

*/
//Promise.allSettled() - waits all promises to finish with status(fulfilled or Rejected)

let order1=Promise.resolve("Order placed");
let payment1= Promise.reject("Payment failed");
let delivery1=Promise.reject("Delivery failed");

Promise.allSettled([order1,payment1,delivery1])
.then((res)=>{
    console.log(res)
})
.catch((error)=>{
    console.log(error);
})
/*
//Promise.race() - takes multiple promises returns the result of the promise that settle first

let p1=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Request one");
    },2000);
})
let p2=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Request two");
    },1000)
})
let p3=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Request three");
    },3000)
})
Promise.race([p1,p2,p3]).then((result)=>{
    console.log(result);
})
.catch((error)=>{
    console.log(error);
})

/*
//Promise.resolve - creates an already fulfilled promise with given value
Promise.resolve("placed")
.then((res)=>{
    console.log(res);
})

//Promise.reject - creates already rejected promise
Promise.reject("Payment Failed")
.then(()=>{
    console.log("Payment Failed");
})
   

//Microtasks are small tasks that JS executes after current synchronous code finishes but beforre the next macrotask
//Microtasks are used to execute promise callback

console.log("Start");

Promise.resolve().then(()=>{
    console.log("Promise executed");
})

console.log("End");
 */