//Generator is a special type of function that can pause its execution and resume it later
//unlike normal function, generator don't execute completely in one call.They produce values one at a time using yield keyword.
//In an E-commerce webiste there are many products, Instead of preparing all products at once ,genertor can provide one by one. this saves memory  
/*
function* display(){         //function* - Declares generator function
    yield 10;
    yield 20;
    yield 30;
}

let res=display();
console.log(res.next());
console.log(res.next());   //returns two properties
console.log(res.next());   //(value and done)  for done(true or false)  false when generator has not completed
console.log(res.next());


//async generator
function getProduct(products){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(products)
        },2000);
        
    })
}
async function* products(){
    yield await getProduct("One plus");
    yield await getProduct("Samsung");
    yield await getProduct("Iphone");
}

async function display(){
    try{
        for await(let product of products()){
           console.log(product);
       }
    }
    catch(error){
        console.log(error);
    }
}
display();
*/

function* generateProductID() {

    let id = 1000;

    while (true) {

        yield id;

        id++;

    }

}

let productID = generateProductID();

console.log(productID.next().value);
console.log(productID.next().value);
console.log(productID.next().value);
console.log(productID.next().value);


