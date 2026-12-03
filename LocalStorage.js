//Browser storage allows website to store information on the user'device so that data can be accessed later without requesting it from server everytime

//COOKIES - are small pieces of data stored by the browser for a website
//Website use cookies to remember information about users and their interactions
//Entering username and pass -> the server verifies credentials -> server sends cookies to browser and browser stores that cookies
//Storage around 4KB per cookies, format is string, Expiration - Can be Configured

document.cookie = "username=Gautam; max-age=3600; path=/"; //max-age=3600 is how long cookies should be store 3600 is 60 mins
console.log(document.cookie); //if we dont mention age of the cookies ,bowser creates session cookies, it generally remains available until browser ends, it is not configured with permanent date,some browser session may restore seesion cookies while reopening previous sessions

//update cookie
document.cookie = "username=Gokul; max-age=3600; path=/";

//Delete cookie
document.cookie = "username=; max-age=0; path=/";

//Local storage is a browser storage mechanism allowa website to store data on user's device and retrive it later, even after browser is closed and reopened
//Storage capacity is around 5MB , Data format is String, no automatic expiration

localStorage.setItem("Username", "Gokul");
localStorage.setItem("Dept", "MBA");
localStorage.setItem("Profession", "Teacher");

console.log(localStorage.getItem("username"));

console.log(localStorage.removeItem("Dept"));

//SessionStorage is a browser storage mechanism allows website to store data temproraily for a particular browser tab
//stored data reamins available while tab's page session is active, when the tab is closed , storage will be cleared
//storage size is around 5mb

sessionStorage.setItem("Product", "Shirt");
sessionStorage.setItem("date", "5");
sessionStorage.setItem("time", "1:00pm");

console.log(sessionStorage.removeItem("time"));
console.log(sessionStorage.getItem("Product"));

//IndexDB - is a browser based database that allows website to store large amount of structured data directly on user's device
//unlike cookies, localstorage and sessionstorage, indexDB stores more complex data, it includes String,numbers,JS object,image and files and other structured data
//Database - A container holds data Storage - browser dependent usually much larger
//Object Store - similar to the MYSQL table,it stores record
//transaction - a process used to read,add,update or delete records safely

let request = indexedDB.open("ShoppingDB", 1);

request.onupgradeneeded = function (event) {
  let db = event.target.result;

  db.createObjectStore("Products", {
    keyPath: "id",
  });
};

request.onsuccess = function (event) {
  let db = event.target.result;

  console.log("Database opened successfully");
};

//ADD
let transaction = db.transaction("Products", "readwrite");
let store = transaction.objectStore("Products");

let req = store.add({
  id: 1,
  name: "laptop",
  price: 5000,
});

req.onsuccess = function () {
  console.log("Product added successfully");
};

req.onerror = function () {
  console.log("Unable to add");
};

//Retrive
let transactionRead = db.transaction("Products", "readonly");
let store1 = transactionRead.objectStore("Products");

let req2 = store1.get(1);
req.onsuccess = function () {
  console.log(req.result);
};

//Modify
let transactionMod = db.transaction("Products", "readwrite");

let store2 = transactionMod.objectStore("Products");

let request = store.put({
  id: 1,
  name: "Gaming Laptop",
  price: 65000,
});

request.onsuccess = function () {
  console.log("Product updated successfully");
};

//DELETE
let transactionDel= db.transaction("Products", "readwrite");

let store3= transactionDel.objectStore("Products");

let request = store.delete(1);

request.onsuccess = function () {
  console.log("Product deleted successfully");
};

/*
localStorage.setItem("Username","Gautam");
localStorage.setItem("Age","22");

console.log(localStorage.getItem("Username"));
console.log(localStorage.getItem("Age"));

console.log(localStorage.removeItem("Age"));

*/
