/*
//Pattern defines what you want to search for or match in a string
let name = "Gautam@123";
let pattern = /Gautam/;
console.log(pattern.test(name));
console.log(/\d/.test(name)); //Any Digit
console.log(/\D/.test(name)); //Any non Digit
console.log(/\w/.test(name)); //Letter,Digit or underscore
console.log(/\W/.test(name)); //Any character except letter,digit or underscore
console.log(/\s/.test(name)); //Any Whitespaces
console.log(/\S/.test(name)); //Any non Whitespaces

//Sets - Range
//character Classes
//instead of specifying every character individually, you can define using range [a-z]
let username = "Gokul123";

console.log(/[abc]/.test(username));    //matches a,b or c (any one)
console.log(/[a-z]/.test(username));    //lowercase
console.log(/[A-Z]/.test(username)); //Uppercase
console.log(/[0-9]/.test(username)); //any number
console.log(/[a-z A-Z]/.test(username)); //both lower and upper
console.log(/[^abc]/.test(username)); //any character except abc

//anchors

let UserName="sabeek123@gmail.com";

console.log(/^sabeek/.test("sabeek123@gmail.com"));     //starts with sabeek
console.log(/com$/.test("sabeek123@gmail.com"));        //ends with com
console.log(/^sabeek$/.test("sabeek123@gmail"));        //starts with and ends wwith

//- Unicode: flag "u" and class \p{...}
//unicode - the u  flag makes the regular expression handle unicode correctly
let text="Hello 😊";
let pattern=/😊/u;
console.log(pattern.test(text));
console.log(text.length);
console.log(pattern.test(text));

// \p{...} - Property Escape
let txt="Gautam @ 1223";
let pattern2=/\p{L}+/gu;          //g - finds all the matches, u -enables Unicode- aware matching, + - matches one or more consecutive letters

//multiline Mode of Anchors ^ and $ - Flag m - is a regular expression flag allows anchors ^ and $ to match the beginning and end of each line
//^ matches beginning of the string, $ matches the end of the string

let text2="Gautam\nNM";                    //without m it will be false
console.log(/^NM/m.test(text2));           
console.log(/$Gautam/m.test(text2));


//Word Boundary - /b
let ex = "JavaScript is a Sripting language";
let pattern3 = /\bJava\b/; //without boundary it will be true, but it has no space between Java and Script. so it will be false
console.log(pattern3.test(ex)); //Using \b boundary

//Special Characters - characters has special meaning in RegExp
// . ^ $ * + ( ) [ ] { } | \
//Escaping means adding backslash before special characters treat it as normal character

let name2 = "Gautam@123";
let pattern2 = /Gautam/;
console.log(pattern2.test(name2));

//Quantifiers - specify how many times a character, character class or group should occur in the same string
let text3 = "Gautam123";
console.log(/a+/.test(text3)); //true a occurs two times
*/

// * – Zero or more occurrences
console.log(/a*/.test("aaa")); // true
console.log(/a*/.test("bbb")); // true           //Even if a doesn't exist, it matches zero occurrences

//? – Zero or one occurrence
console.log(/colou?r/.test("color")); // true     //here u? means u is optional
console.log(/colou?r/.test("colour")); // true

//{n} – Exactly n occurrences
console.log(/a{3}/.test("aaa"));
console.log(/a{2}/.test("aaa"));

//{n,m} – Minimum and maximum occurrences
console.log(/a{2,3}/.test("aaa"));
console.log(/a{2,4}/.test("a")); //false occurs one time

/*
//Greedy and Lazy Quantifiers - try to match as many character as possible, whereas lazy quantifiers try to match as few character as possible while still satisfying the pattern
//greedy matching

let text4 = "<h1>Hello</h1><h1>Welcome</h1><h4>JavaScript</h4>";
let res = text4.match(/<h1>.*<\/h1>/); //matching text as possible
console.log(res[0]); // .* -tries to consume as many characters as possible
*/
/*
//Lazy Quantifier
//lazy means matching as little text as possible

let text5 = "<h1>Hello</h1><h1>Welcome</h1><h4>JavaScript</h4>";
let res2 = text5.match(/<h1>.*?<\/h1>/); //extracting smallest matching portion
console.log(res[0]); //Extract seperate HTML-like tags
*/
/*
//Capturing group - allows us to group part of regular expression and capture the unmatched text seperately so that we can access and reuse it
//We use parantheses () to capture a specific portion of matched text

let text = "Gautam is 22 years old";
let pattern = /(\w+) is (\d+) years old/;
let result = text.match(pattern);

console.log(result[0]);
console.log(result[1]);
console.log(result[2]);

*/
/*
//backreference allows us to reuse a value that was already captured by capturing
//it checks whether a previously captured value appears again in the string
// (\N)
let ex2="hello hello";               
let pattern4=/(\w) \1/;         //w - captures 1st word
console.log(pattern.test(ex2));  //\1 checks whether the same captured word appears again

let pattern5= /(?<word>\w+) \k<word>/;   //(?<word>\w+) -> (\w+)   refers using group name
console.log(pattern.test(ex2));          // \k<word>  -> \1

*/
//Alternaion (OR) | - allows us to match one option OR another option in regular expression
//it works like OR operator

let text6= "I like JavaScript";
let pattern6=/Java|Python/;            //Java is present ,So true

console.log(pattern6.test(text6));   

//LookHead - check what comes next(?=) , Lookbehind - checks what comes before
let txt3="100 rupees";
let pattern =/\d+(?=rupees)/;
let patternNeg =/\d+(?! rupees)/;

let res2=txt3.match(pattern);
let res3=txt3.match(patternNeg);
console.log(res3[0])
console.log(res2[0]);

//LookBehind - particular values comes before the current position
let text5="$100";
let pattern4= /(?<=\$)\d+/;

let result = text.match(pattern);
console.log(result[0]);