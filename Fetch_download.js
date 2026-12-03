//Fetch API is a modern JS features used to send HTTP request to server and receives response from the server
//Fetch allows JS to communicate with backend server and exchange data
//fetch(url) is JS function and URL is an endpoint, Request sends to endpoint and returns a promise
//fetch returns a promise because the server response takes time
//By default fetch uses GET method

/*
let res=fetch("https://jsonplaceholder.typicode.com/users");
console.log(res);         //got Promises<Pending> , not actual data immediately, Becausse browser is waiting for the server to respond

//With promise (.then)
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>{                                //.then handles fulfilled promise
        return response.json();                      // response is the parameter that receives HTTPs response,  response contains information such as status code,header and response body. response.JSON() reads and parses the response body                                            
    })                                              //reponse won't get the data , it rececives the status code ,header and response body
    .then(data=>{
        console.log(data);
    })

  
//Formdata -  is a inbuit JS object which is used to collect the data of the form, form data stores information as key and values

let formdata = new FormData();
formdata.append("name", "Gautam"); //adds new value
formdata.append("age", 22);
formdata.set("age", 23); //adds or replace a value
formdata.append("Dept", "MCA");
console.log(formdata.get("Dept")); //retuns a value
console.log(formdata.getAll("name")); //retuns all keys
console.log(formdata.has("age")); //checks whether the value is exists
formdata.entries(); //returns all key and values
formdata.keys(); //returns all key
formdata.values(); //returns all values

console.log(formdata); //{ name: 'Gautam', age: '22', Dept: 'MCA' }

//FETCH DOWNLOAD
//Fetch download - helps to track the progree of the downloading document using JS
//it is used to display - how much data has been downloaded, how much data is remaining, download percentage and progress bar
//fetch supports donwloading data , but promise does not directly provide download progress event
//for download progress we can use response.body + readable.stream +getReader()

//Stream allows us to receive the data into smaller chunks
//response.body - Access the response stream
//getReader() - to read stream chunks
//reader.read - reads next chunks
//value - containes the received chucks
//done - indicates whether the stream has finished

let response = await fetch(url);
let reader = response.body.getReader();
let result = await reader.read();
console.log(result);

//ABORT - is a builtin JS Object used to cancel the asynchronous operation, including fetch request
let controller = new AbortController();
fetch("url",{
    signal: controller.signal
});
controller.abort();


//URL Object - in JS is used to Create, Access, Modify and Manage URLs programatically
//Instead of treating an URL as long string, JS allows us to divide it into individual parts and work with them easily
let url = new URL("https://example.com/products?id=101&category=mobile");
console.log(url);

console.log(url.protocol); //https
console.log(url.hostname); //example.com
console.log(url.pathname); // /products
console.log(url.search); // ?id=101&category=mobile
console.log(url.href); // Complete URL

console.log(url.searchParams.get("id"));
console.log(url.searchParams.get("category"));

//set,get,has,delete
url.searchParams.set("id", "101");
url.searchParams.set("category", "shirt");
url.searchParams.has("category", "shirt");
console.log(url.href);


//Static Methods are called directly using the URL class rather than through a URL object
//URL.canParse - checks whether URL is valid
//URL.parse - Creates URL Object or return null if invalid

if (URL.canParse("https://example.com")) {
  console.log("valid");
} else {
  console.log("Invalid");
}


//instance method
//toString() - helps to return URL as String
//toJSON() - Returns the URL as a string for JSON serialization

console.log(url.toString());
console.log(url.toJSON());

//Real World - when user selects a products which contains category,price and brand. you need to send details to backend, instead of manually joining strings, use a URL object
let url1 = new URL("https://example.com/products");
url1.pathname="JavaScripandNodejs"
console.log(url1.href);
url.searchParams.set("category", "mobile");
url.searchParams.set("price", "20000");
url.searchParams.set("brand", "Samsung");

console.log(url.href);

//then send as request
fetch(url)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });


//XMLHttpRequest(XHR) -  is a JS Object used to communicate with server by sending HTTP request and receiving response without reloading the webpage
//Both Fetch and XMLHttpsRequest performs same tasks but XML is an older JS API
//if fetch API is modern ,why do we still need XML , reason is upload progress tracking
//when uploading 500MB video XMLHttpReq can track the upload progress

let xml=new XMLHttpRequest();                   //creating object
xml.open("GET", "https://example.com/users");   //open() initialises HTTP request
xml.responseType = "json";                      //Expects server to return json data
xml.onload =function(){                         //onload event handler,it executes when request completes successfully at network level
    conssole.log(xhr.response);                 //repsonse contains received data from backend
};

xml.onerror=function(){
    console.log("Network error");
}
xml.send();

*/

//Resumable File Upload is a technique that allows user to upload larger file in smaller s=chunks and continue uploading a entire file again when internet disconnects
//Imagine a file size is 500mb and 300mb uploaded, internet suddenly disconnects, with resumable upload server remembers remaining mb
//steps - selectFile, Divide File, Upload chunks, track Progress, Connection interrupted, Resume upload, complete upload
//we divides file using slice()

let fileInput = document.getElementById("img");
let file = fileInput.files[0];
let chunksize = 1024 * 1024; //1MB
let chunk = file.slice(0, chunksize);
let chunk1 = file.slice(chunksize, chunksize * 2);
let chunk2 = file.slice(chunksize * 2, chunksize * 3);

console.log(chunk);
console.log(chunk.size);

let fileInput = document.getElementById("img");
let file = fileInput.files[0];

let chunkSize = 1024 * 1024;
let start = 0;

function uploadChunks() {
  if (!file) {
    console.log("Select a file first");
    return;
  }

  if (start >= file.size) {
    console.log("Upload completed");
    return;
  }

  let end = Math.min(start + chunkSize, file.size);
  let chunk = file.slice(start, end);
  let xhr = new XMLHttpRequest();
  xhr.open("POST", "/upload");

  xhr.onload = function () {
    if (xhr.status === 200) {
      console.log("Uploaded:", end, "bytes");
      start = end;
      uploadChunks();
    }
  };
  xhr.onerror = function () {
    console.log("Upload interrupted. Resume from:", start);
  };
  xhr.send(chunk);
}


//Long Polling is a technique used by web application to receive new information from server without continously sending requests at very short intervals
//In chat application, sends message to someone and want to get reply as soon as they send it
//Polling -sends requests repeadly at fixed interval and Long polling sends request and wait for response


//WebSocket is a communication technology that establishes two way connection between a client and server
//once connection is established, both the browser and server can send message to each other at any time without creating a new HTTP request for every message
//Browser connects to server once(Handshake), Connection stays open, Browser can send messages and server can send whenever needed
//socket helps in sending and receiving msg

//Server-Sent-Events(SSE) is a technology that allows a server to continously send real time updates to browser through a single HTTP conection
//unlike web socket ,SSE supports communication in only one direction
//whenever score changes, you want browser to receive latest score, stock prices, ordertracking
//implemented this on backend


//status code
//200 - OK (request successfull)
//201 - Created (New resource created)
//400 - Bad Request
//401 - Unauthorized
//403 - forbidden(Access not allowed)
//404 - Not found
//500 - Internal server(error on server)

//Header - additional information sets with request or response such as content type,length,cache
//Response body - contains actual data sent by the server

//GET - retrives, POST -Sends, PUT - Updates, Delete - Deletes
