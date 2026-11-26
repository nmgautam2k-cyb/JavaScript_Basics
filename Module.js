//Module is a seperate JS file it has reuseable code such as variables,function,classes or objects
//instead of writing all your JS code at single file , we can divide it into multiple files and connect them using export and import
//Suppose we have Product.js, cart.js, login.js etc, Each file has different functionalities
//Export - means making varibles,functions ,classes of one file can be use in another JS module

//Named Export - we use keyword export before declaration
//Default export - A export of whole module defaultly
//Import - means accessing the exported varaibles, functions or classes from another 
//Dynamic import means importing a module using import() expression at run time

import {loadPro} from "./Module2.js"

export let productName="Mobile";
export let price= 45000;

export function products(){
    console.log(`this ${productName} price  is ${price}`)
}
//export{productName,price};    exporting as whole - (ES6) 
//module.exports={productName, price,products}; - CommonJS export



loadPro();