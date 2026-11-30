//Events are action or occurance that happen in the browser. they can triggered by varous user interactions or by the browser itself 
//There are 3 ways to handle events they are inline event handling(HTML attribute), DOM Property, addEventListner()
//Event types 
//Mouse Events- click,dblclick,mousedown,mouseup,mousemove,mouseover,mouseenter
//keyboard Events - keydown - triggers when key is pressed ,keyup - triggeres when key is released
//form Events - submit, reset, input, change, focus, blur, inavlid, select

//Browser Events - Browser Events are action or occurance that happen in the web browser due to user interaction and browser activites
//EventHandler - is a function that executes when a particular events occurs
//EventListner - is a mechanism that listens for particular events to invoke when event occurs
/*
let taskInput=document.getElementById("task-input");
let addBtn=document.getElementById("addBtn");
let taskList=document.getElementById("taskList");
let error=document.getElementById("error");

addBtn.addEventListener('click',()=>{
    let taskvalue=taskInput.value.trim();

    if(taskvalue===""){
        error.textContent="Please enter task";
        return;
    }

    error.textContent="";

    let li=document.createElement("li");
    let span= document.createElement("span");
    span.textContent=taskvalue;
    span.classList.add("span-text");

    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="delete";
    deleteBtn.classList.add("deletebtn");

    deleteBtn.addEventListener('click',()=>{
        li.remove();
    });

    li.append(span,deleteBtn);
    taskList.appendChild(li);

    taskInput.value="";




})

*/
