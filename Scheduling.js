//Scheduling means executing a function after a specific amount of time or repeadely at regular intervals
//setTimeout() - Executes a function once after a spefic delay
//setInterval() - Executes a function repeatedly after a specified interval
/*
//setTimeout(function,delay);
setTimeout(()=>{
    console.log("Hello");
},2000);


//setInterval   -  repeadely executes function with 2 seconds interval
setInterval(()=>{
    console.log("JavaScript");
},2000);


setInterval(()=>{
    let time=new Date();

    console.log(time.toLocaleTimeString());    //displays time for every second
},1000);


//Ex-1 (setTimeout)
function Products(){
    console.log("Products are ready");

    setTimeout(()=>{
        console.log("Order is Delivered")
    },3000);

    console.log("Order is dispatched");
}
Products();


//clearTimeout - it stops the setTimeout
//User schedules an order notification. Before the notification appears, the user cancels the order(in that scenerio we use clearTimeout)
let timer= setTimeout(()=>{
    console.log("Order is packing");
},2000);

clearTimeout(timer);      //Output is nothing



//clearInterval - it stops setInterval
let count=0;

let timer2=setInterval(()=>{
    count++

    console.log(count);

    if(count>7){
        clearInterval(timer2);
    }
},2000)

*/
//Function forwarding - Passing function and its arguments from one function to another function without changing the behaviour

function add(a,b){
    return a+b;
}
function forward(fn,x,y){
    return fn(x,y);
}
console.log(forward(add,10,20));
