//Micro tasks are the small tasks that JS schedules to execute after current synchronous code finishes and before the next tasks
console.log("Start");
Promise.resolve().then(()=>{
    console.log("Promises Executed");
})

console.log("End");  //output start,End,Promise Executed