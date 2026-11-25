//Promise is an JS object used to handle asynchronous operation,it represent that result will be available in the future ,either success or failure.
//Promise has Three state they are Pending,Fullfill,Reject
/*
let order= new Promise((resolve,reject)=>{
    let payment=true;

    if(payment){
        resolve("payment successfull");
    }
    else{
        reject("Payment Failed");
    }
})

//scenerio based
IsExist=true;
function waitIn(){
    return new Promise((resolve,reject)=>{
        if(IsExist){
            resolve("Things Purchased");
        }
        else{
            reject("Not exist");
        }
    })

}

function buyThings(){
    waitIn().then((message)=>{
        console.log(message);
    })
    .catch((error)=>{
         console.log(error);
    })
    
    .finally(()=>{
        console.log("Go Home");
    })
}
buyThings()

//async/await is  modern way to handle asynchronous operation in JS, it makes promises-based code easier to read and write

async function getProducts(){
    let response= await fetch("https://api.com");


}











//Placing an order
function placeOrder(payment){
    return new Promise((resolve,reject)=>{
        console.log("Order processing");

        setTimeout(()=>{
            if(payment){
                resolve("Payment loading");
            }
            else{
                reject("Payment Failed");
            }
        },3000);
    });
}

async function process(){
    try{
        let result=await placeOrder(false);
        console.log(result);
    }
    catch(error){
        console.log(error);
    }

}
process()


//Promise Chaining

placeOrder(true).then((message)=>{
    console.log(message);
    return "Payment Fetching"
})
.then((message)=>{
    console.log(message);
        return("Payment Successfull");
}) 

.then((message)=>{
    console.log(message);
})

.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    setTimeout(()=>{
       console.log("Succesfully Finished")
    },4000)
})


*/
function placeorder(orderPlaced){
    return new Promise((resolve,reject)=>{
        if(orderPlaced){
            resolve("Order Placed");
        }
        else{
            reject("Failed");
        }
    })
}

async function OrderProcess(){
    try{
        let res= await placeorder(false);
        console.log(res);
    }
    catch(error){
        console.log(error);
    }
}
OrderProcess();