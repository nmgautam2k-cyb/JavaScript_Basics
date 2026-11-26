/*

//Browser Envirnoment - provides JS with additional features to interact with the browser
//DOM -  Access and Modify HTML elements
//BOM -  interact with browser feature
//Events - Respond to clicks, keyboard input etc
//Timers - executes code after a delay
//Fetch API -communicated with server

//Document - is a browser provided object that represent the currently loaded HTML

console.log(document);        //shows HTML document we can temprorarily modify it
console.log(window);          //Allows us to inspect object in developer tools      
console.log(window.sessionStorage);   
console.log(window.localStorage); 
console.log(window.alert); 
console.log(window.setTimeout); 
console.log(location);

//window is not available in Node.js by default because node.js doesn't provide a browser window environment

//getElementById();
let head=document.getElementById("head");   //Selecting HTML Element by ID
head.textContent="Demo Practical"           //Changing Text Content without make changes on HTML file

*/

//QUERY SELECTOR - is used to select an HTML element from DOM using CSS Selector 
let head1=document.querySelector("h1");     //used to display whole elements with tags
console.log(head1);
head1.textContent="DEMMOOO";


/*

//DOM - Document Object Model
//when we write HTML code, the browser converts HTML code into a tree-like structure called DOM
//Access HTML Elements, change text and content, Modify styles, Handle user interactions

//Walking DOM - Navigation between HTML elements from one element to another using JS
//parentElement

let heading =document.getElementById("head");
let cont=document.getElementById("container");
console.log(heading.parentElement);      //displays parent (container)
console.log(cont.children);              //displays children
console.log(cont.firstElementChild);     //displays First child
console.log(cont.lastElementChild);      //displays last child
console.log(heading.nextElementSibling); //displays next sibiling of first Element

//Nodes vs Elements
//Nodes is a basic object in the DOM tree
//Element nodes are -div, h1, p, button - 1
//text nodes are Practical,Hello this is for practice, Click me - 3
//Comment node is comment line - 8
//Document node - 9

//nodeType tells us what kind ofnode we are accessing
console.log(cont.nodeType);
console.log(cont.firstChild.nodeName);
console.log(cont.children[0].nodeName);

//DOM Properties
//when browser loads html, HTML become tree like structure and it becomes JS object, These object have properties that JS can access and modify

let inputbox=document.getElementById("input-txt");
console.log(inputbox.id);
console.log(inputbox.type);
console.log(inputbox.value);                   //both returns name
console.log(inputbox.getAttribute("value"));   //both returns name

inputbox.value="Gokul";
console.log(inputbox.value);                    //returns overrided text
console.log(inputbox.getAttribute("value"));   //returns same text

/*
let image = document.getElementById("photo");
console.log(image.getAttribute("src"));
image.setAttribute("src", "new.jpg");
console.log(image.hasAttribute("src"));
image.removeAttribute("src");
*/
 
//Modifying Document -  means using JS to change content of HTML elements dynamically
let para=document.querySelector("#para");
para.textContent="this is Demoooo"

//Create Element - to create an element from JS
let container=document.getElementById("container");
let paragraph = document.createElement("p");
paragraph.textContent="This is newly created paragraph"
console.log(paragraph);                                 //displays only on console not on browser till this line

//APPEND - Inserts content at end
//To display created paragraph on browser (use append)
//container.append(paragraph);

//prepend - Inserts content at beginning
//container.prepend(paragraph) 

//after - Inserts after a element
container.after(paragraph)

//To Remove Element of HTML element from JS
let btn=document.getElementById("btn");
btn.remove();                                         //Button removed


