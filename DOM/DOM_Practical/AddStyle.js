/*
let head=document.getElementById("head");
head.style.color= "blue";
head.style.backgroundColor="red"
head.style.fontSize="40px"
head.style.marginTop="30px"
*/
let heading = document.querySelector("#heading");

//adds color
let add1=document.querySelector("#add");
add1.addEventListener("click",()=>{
    heading.classList.add("highlight")
})

//removes color
let remove=document.querySelector("#remove");
remove.addEventListener("click",()=>{
    heading.classList.remove("highlight");
})

//performs both action add and remove
let toggle=document.querySelector("#toggle");
toggle.addEventListener("click",()=>{
    heading.classList.toggle("dark")
})

let check=document.querySelector("check");
check.addEventListener("click",()=>{
    heading.classList.contains("normal")
})