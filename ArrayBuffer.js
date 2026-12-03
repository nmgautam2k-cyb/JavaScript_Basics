/*
//Array buffer is a object that creates block of memory to store raw binary data ,helps to allocate memory for storing raw binary data(bytes) in JS
//when JS needs to work with files such as images,audio,video,PDFs or network data, it often needes to access their actual binary bytes
//Real time - user upload their profile on registration page 

//Typed arrays is a JS object that allows us to read and write binary data stored inside an arrayBuffer
//ArrayBuffer - Allocates memory and typed array allows to access and modify

let buffer=new ArrayBuffer(4);  //allocates 4  bytes of memory
let numbers =new Uint8Array(buffer);      // U - Unsigned(no negative values),8- 8 bits(1 byte) , it stores integer value from 0 to 255
//let numbers =new Int8Array(buffer);       // Supports negative values
//let numbers =new Uint8Array(buffer);    // U - Unsigned(no negative values),8- 8 bits(1 byte) , it stores integer value from 0 to 255

numbers[2]=55;  //1 byte, So 8 bits for each 
numbers[0]=33;
numbers[3]=12;
console.log(numbers[0]);
console.log(numbers[3]);
console.log(numbers[2]);

console.log(numbers);

let buffer1=new ArrayBuffer(3);
let data= new Int8Array(buffer1);

data[0]=23;
data[2]=55;
data[1]=33;

console.log(data[1]);
console.log(data.length);       
console.log(data.byteLength);   //allocated memory

//Float64Array

let num=new Float64Array(12);   //64 bit each so 8 bytes

num[0]=23.44456;
num[3]=43.55667;
console.log(num);
console.log(num.byteLength);   //8*12=96
console.log(num.length);

//BigInt64Array - stores 8 byte (negative num allowed)

let data3= new BigInt64Array(4);

data3[0]=2n;
data3[2]=5444n;
data3[1]=322222444n;

console.log(data[1]);
console.log(data.length);       
console.log(data.byteLength);   //allocated memory
 
//BigUint64Array  - Unsigned values allowed

let data1= new BigUint64Array(4);

data1[0]=344444n;
data1[2]=1033233n;
data1[1]=24556665n;

console.log(data1[1]);
console.log(data1.length);       
console.log(data1.byteLength);   //allocated memory

//Binary Array is like array structure and it is commonly used to represent binary data and Typed array is used to represent and manipulate binary data
let num2=new Uint8Array(5);
console.log(num2);
console.log(num2.buffer)

//methods of binary array - set ,slice, subarray, fill
num2.set([3,45,6,76,88]);
//console.log(num2);

let res=num2.slice(0,3);    //slice
console.log(res);

let res2=num2.subarray(1,3); //subarray
console.log(res2);

let res3=num2.fill(10);     //filled with number 10
console.log(res3);

*/



//Text Encoder and Decoder- Supports UTF - 8
//Text Encoder - Encoding String into bytes and back to String is Decoding
//In chat application user sends a message, your application may need to encode the message into bytes before sending it through binary based communication
//When receiver gets those bytes , TextDecoder can convert them back to readable format

let encoder= new TextEncoder();
let text = "Hello";
let finalEncode = encoder.encode(text);
console.log(finalEncode);


let decoder= new TextDecoder();
let bytes = new Uint8Array([22,34,65,24,55,66]);
let finalDecode = decoder.decode(bytes);
console.log(finalDecode);

//Blob - blob in Js is a object that converts that is used to represet raw and immutable data such as text,image,audio,video etc
//A blob stores data as file - like object that JS can read ,display or send
//An application where users can download a report which is generated using JS and generated text is currently just a string, Converts that sting into a file-like object and allows users to download it

//Creating donwloadable CSV file, Previewing Selected images, Handling generated PDF and working with audios and videos

let str="Hello bro"
let blob = new Blob([str], {type: "text/plain"});
console.log(blob);
console.log(blob.size);

//file - file in JS is a Object represent a file selected by user or Obtained from another source
//In an application user uploads their profile and by using file object JS can access through a file object
//JS can perform several validation like image size,resolution, image type, preview image etc

let fileIn=document.getElementById("fileInput");

fileIn.addEventListener("change",()=>{
    let file1=fileIn.files[0];
    console.log(file1);

})

//FileReader reads the content of a file or blob asynchronously
//used when we need to read actual content of the file
//Read a text and displays it, Reads an image and show its preview, Reaad a PDF as a URL
//Three Important reading methods: readAsText(file), readAsDataURL(file), readAsArrayBuffer(file)

let reader = new FileReader();


