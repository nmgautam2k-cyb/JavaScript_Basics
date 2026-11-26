/*
//const {productName,price,produtcs}= require("./Module.js");  - CommonJS Import
import {productName,price} from "./Module.js"
console.log(productName);
console.log(price);
*/

//dynamic import

export async function loadPro(){
    let res= await import("./Module.js");

    console.log(res.productName);
    console.log(res.price);

}
export async function loadPro1(){
    let res= await import("./Module.js");

    console.log(res.productName);
    console.log(res.price);
    
}
export async function loadPro2(){
    let res= await import("./Module.js");

    console.log(res.productName);
    console.log(res.price);

}
loadPro();

export {loadPro,loadPro1,loadPro2};