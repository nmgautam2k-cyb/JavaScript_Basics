/*
//const {productName,price,produtcs}= require("./Module.js");  - CommonJS Import
import {productName,price} from "./Module.js"
console.log(productName);
console.log(price);
*/

//dynamic import
async function loadPro(){
    let res= await import("./Module.js");

    console.log(res.productName);
    console.log(res.price);

}
loadPro();