// // // // console.log("hello")
// // // // console.log(5*6)
// // // // let name = "RAj";
// // // // console.log(name)

// // // // var name = "charku"
// // // //  var name = "sonam"  // Allowed
// // // // console.log(name) ; 

// // // // let city = "satna"
// // // // city ="maihar"  // allowed
// // // // console.log(city)

// // // // const country = "India"
// // // // console.log(country)


// // // // if (true) {
// // // //     console.log(name);
// // // // }    


// // // // {
// // // //     let a = 10;
// // // //     console.log(a);
// // // // }

 
// // // // Data types 
// // // // 1. Primitive Data Types (7 Types) - Primitive ka matlab hai - single value hold karte hai, aur immutable (change nhi hote directly )

// // // // 1. Represents both integers and floating-point numbers 

// // // // let a = 10;
// // // // let  b = 10.5;

// // // // console.log(typeof a); // "number"

// // // // 2. String - Used for textual data - enclosed in single (''), double("") or backticks (``)
// // // // let name = "Raj";
// // // // let greeting = 'Hello';
// // // // let message = `Welcome ${name}`;

// // // // console.log(typeof name);  // "string"


// // // // 3. Boolean - Only two possible values - true or false 

// // // // let isActive = true;
// // // // let isLoggedIn = false;

// // // // console.log(isActive);-
// // // // console.log(isLoggedIn);

// // // // let fullName = "Raj" + "Bahor";
// // // // console.log(fullName)



// // // // Operators & Conditional Statement 

// // // // let x = 5;
// // // // x += 5; // 
// // // // x -= 5; // 
// // // // console.log(x);


// // // // let age = 18;
// // // // console.log(age === 18);
 
// // // // console.warn('this is warning');
// // // // console.error('This is Error');



// // // //  alert("are you sure");  //   for message
// // // //  confirm("are you 18 ");   // to confirm yes/no
// // // //  prompt ("Enter your name"); // write answer 


// // // // var ans = confirm('Are you 18+');

// // // // console.log(ans);

// // // // var user = prompt('Enter your name');
// // // // var age = prompt('Enter your age');

// // // // console.log(user,age);
// // // // console.log(window);

// // // // mocha  
// // // // ES6
 
// // // // var dulha =  'Salmon'
// // // // var dulhan = 'Kat'

// // // // dulha = 'Vicky'

// // // // console.log(dulha, 'weds', dulhan);

// // // // Revision & Functions 

// // // // let str = "Hello World";
// // // // console.log(str.slice(0,5));

// // // // // replace
// // // // let text ="Hello";
// // // // console.log(text.replace("H","J"));

// // // // let x = 10;
// // // // if (x>5){
// // // //     console.log("Big number");

// // // // }  

// // // // let age = 18;
// // // // let status = age >= 18 ? "Adult": "minor";
// // // // console.log(status);


// // // // function
// // // function greet(chacha){
// // //     console.log(chacha);
// // // }
// // //       greet('hey');
// // //       greet("hello");
       
// // // // What is parameter



// // // // Day - 18 

// // // // rest parameters
// // // function abcd (a,b,c,...chacha){
// // //     console.log(a,b,c,chacha);
// // // }
// // //     abcd(1,2,3,4,5);


// // //     hoisting


// // //     **Hoisting JavaScript ka ek important concept hai**, aur mai tumhe isko **simple Hinglish + real examples** ke saath samjhata hoon 👇

// // // ---

// // // # ⭐ **What is Hoisting in JavaScript?**

// // // Hoisting ka matlab hai:

// // // ### **JavaScript code chalne se pehle variables aur functions ko memory me upar utha deta hai.**

// // // Yaani **declare** to pehle hota hai, par **use** baad me hota hai.

// // // But **values** hoist nahi hoti — sirf **declarations** hoist hote hain.

// // // ---

// // // # 🔥 **Simple Definition**

// // // **Hoisting = JavaScript moves declarations to the top before executing the code.**

// // // ---

// // // # 📌 **Example 1: Variable Hoisting (var)**

// // // ```javascript
// // // console.log(a);  
// // // var a = 10;
// // // ```

// // // ### **Output:**

// // // ```
// // // undefined
// // // ```

// // // ### **Why?**

// // // Because JavaScript internally is like:

// // // ```javascript
// // // var a;     // hoisted
// // // console.log(a);
// // // a = 10;
// // // ```

// // // ---

// // // # 🚫 **Let & Const Hoisting (Temporal Dead Zone)**

// // // `let` aur `const` bhi hoist hote hain, **but initialize nahi hote**.
// // // Isliye error aata hai:

// // // ```javascript
// // // console.log(b); 
// // // let b = 20;  
// // // ```

// // // ### **Output:**

// // // ❌ ReferenceError: Cannot access 'b' before initialization

// // // **Reason:**
// // // `let` aur `const` ka hoisted memory block "Temporal Dead Zone (TDZ)" me hota hai execution se pehle.

// // // ---

// // // # 🟢 **Function Hoisting**

// // // ### **Function declarations are fully hoisted**

// // // Isliye tum function ko pehle call kar sakte ho:

// // // ```javascript
// // // greet();   

// // // function greet() {
// // //   console.log("Hello!");
// // // }
// // // ```

// // // ### Output:

// // // ```
// // // Hello!
// // // ```

// // // Kyuki JavaScript internally:

// // // ```javascript
// // // function greet() { ... }
// // // greet();
// // // ```

// // // ---

// // // # 🔴 **Function Expressions are NOT hoisted**

// // // ```javascript
// // // sayHi();  

// // // var sayHi = function() {
// // //   console.log("Hi!");
// // // };
// // // ```

// // // ### Output:

// // // ```
// // // TypeError: sayHi is not a function
// // // ```

// // // Kyuki hoisting only:

// // // ```javascript
// // // var sayHi;     // undefined
// // // sayHi();       // undefined()
// // // sayHi = function() {...}
// // // ```

// // // ---

// // // # 🎯 **Real-Life Example (Hinglish)**

// // // Socho tum class me aaye, teacher ne board pe likhne ko bola:
// // // “Pen kaha hai?”

// // // Tum bolte ho:
// // // “Mere bag me hai… lekin abhi tak nikal ke nahi rakha.”

// // // Exactly ye hoisting hai 👇

// // // * Pen declare (bag me): hoisted
// // // * Pen initialize (table pe rakhna): execution phase

// // // ---

// // // # 🧠 **Hoisting Remember Karne Ka Easy Trick**

// // // ✔ **var = hoist hota hai (initial value: undefined)**
// // // ✔ **let/const = hoist to hota hai but use nahi kar sakte (TDZ error)**
// // // ✔ **function declaration = fully hoisted**
// // // ✔ **function expression = hoisted but as undefined**

// // // ---

// // // Agar chaho to mai tumhe **hoisting par interview-level tricky questions** bhi bata sakta hoon.

// // // js me variables and function unko js declaration waala part top me le jata hai aur ise me hoisitng kahte hai 



// // // iife - immediately invoked function expression

// // IIFE JavaScript ka ek bahut important concept hai — chalo isko **simple Hinglish + examples** ke saath samajhte hain** 👇🔥**

// // ---

// // # ⭐ **IIFE Kya Hai? (In Hindlish)**

// // **IIFE ka full form hai: *Immediately Invoked Function Expression***
// // Yaani ek aisa function **jo declare hote hi turant execute ho jata hai** — bina usko call kiye.

// // ### 📌 Simple Definition:

// // **IIFE = Function jo banate hi chal jaye.**

// // ---

// // # 🟢 **Basic Syntax (Must learn)**

// // ```javascript
// // (function() {
// //     console.log("This is IIFE!");
// // })();
// // ```

// // Yahan

// // * function ko `()` me wrap kiya
// // * aur end me dusra `()` dala → ye us function ko immediately execute karta hai

// // ---

// // # 🎉 **Output:**

// // ```
// // This is IIFE!
// // ```

// // ---

// // # ⭐ **Why we use IIFE? (Real reasons)**

// // ### ✔ 1. **Global scope ko pollute hone se bachane ke liye**

// // IIFE ke andar jo variables hote hain wo bahar available nahi hote.

// // Example:

// // ```javascript
// // (function() {
// //     let a = 10;
// // })();
// // console.log(a); // ❌ error
// // ```

// // Ye bahut useful hai jab hum large code me variables ko hide karna chahte hain.

// // ---

// // ### ✔ 2. **Private variables banane ke liye**

// // IIFE ek tarah se “private space” deta hai — jisme hum sensitive data rakh sakte hain.

// // ---

// // ### ✔ 3. **Code ko turant run karne ke liye**

// // Jab tumhe koi initialization code immediately run karwana ho.

// // Example:

// // ```javascript
// // (function() {
// //     console.log("App Started");
// // })();
// // ```

// // ---

// // # ⭐ **Real-Life Example (Hinglish)**

// // Socho tum room me jaate hi automatically light ON ho jaye —
// // tumhe switch dabane ki zaroorat nahi.

// // Ye hi IIFE ka concept hai:
// // **function create hote hi automatically chal jaye.**

// // ---

// // # 🟨 **IIFE with Parameters**

// // ```javascript
// // (function(name) {
// //     console.log("Hello " + name);
// // })("Raj");
// // ```

// // **Output:**

// // ```
// // Hello Raj
// // ```

// // ---

// // # 🟪 **Arrow Function IIFE**

// // ```javascript
// // (() => {
// //     console.log("Arrow IIFE running");
// // })();
// // ```

// // ---

// // # 🎯 **When to Use IIFE?**

// // * Module pattern
// // * Instant setup code
// // * Execution without calling
// // * To avoid variable conflicts
// // * Old JavaScript code me common use

// // ---

// // # ✔ **Short Summary**

// // | Feature   | Explanation                                                |
// // | --------- | ---------------------------------------------------------- |
// // | Full Form | Immediately Invoked Function Expression                    |
// // | Meaning   | Function bana → turant execute                             |
// // | Benefit   | Global variables avoid, private scope, immediate execution |
// // | Syntax    | `(function(){})();`                                        |

// // ---

// // Agar chaho to mai tumhe **IIFE ke tricky interview questions** bhi de sakta hoon.


// // hofs 

// **HOFs = Higher Order Functions**
// JavaScript ka ek bahut hi important concept hai — chalo isko **simple Hinglish + real examples** me samajhte hain 👇🔥

// ---

// # ⭐ **HOFs (Higher-Order Functions) Kya Hoti Hain?**

// ### 👉 **Higher Order Function wo function hota hai jo:**

// 1. **Ek function ko argument ke roop me accept kare**
// 2. **Ya ek function ko return kare**

// Yaani agar koi function **function ko input le ya output de**,
// to wo **Higher Order Function** kehlaata hai.

// ---

// # 📌 Simple Definition:

// **HOF = Function jo function ke saath kaam kare.**

// ---

// # ⭐ **Why HOFs are useful?**

// * Code short & clean ho jata hai
// * Reusability badhti hai
// * Functional programming easy ho jati hai
// * Complex logic ko easy parts me tod sakte ho

// ---

// # 🟢 **Real-Life Example (Hinglish)**

// Socho tum ek dukan me gaye —
// Shopkeeper bolta hai:

// “Yeh list do, mai uske hisab se saman pack kar dunga.”

// Tum list = function
// Shopkeeper = Higher Order Function

// Wo tumhara function (list) ko **input** me le raha hai.

// ---

// # ⭐ **Example 1: Function passed as argument**

// ```javascript
// function greet(name) {
//   return "Hello " + name;
// }

// function processUser(callback) {
//   console.log(callback("Raj"));
// }

// processUser(greet);
// ```

// ### ✔ Why this is HOF?

// `processUser` ek function `callback` accept kar raha hai → **HOF**

// ---

// # ⭐ **Example 2: Function returning another function**

// ```javascript
// function outer() {
//   return function() {
//     console.log("Inner function running!");
//   };
// }

// const innerFunc = outer();
// innerFunc();
// ```

// ### ✔ Why this is HOF?

// Kyuki `outer()` ek function return kar raha hai → **HOF**

// ---

// # ⭐ **Example 3: Array Methods — All are HOFs**

// ### 🔹 `map()`

// ```javascript
// const nums = [1, 2, 3];

// const doubled = nums.map(function(n) {
//     return n * 2;
// });

// console.log(doubled);
// ```

// **map ek HOF hai** kyunki ye function ko as argument accept karta hai.

// ---

// ### 🔹 `filter()`

// ```javascript
// const ages = [12, 18, 25];

// const adults = ages.filter(age => age >= 18);
// ```

// ---

// ### 🔹 `reduce()`

// ```javascript
// const sum = [1, 2, 3].reduce((a, b) => a + b);
// ```

// ---

// # ⭐ **Short & Sweet Summary**

// | Feature  | Meaning                         |
// | -------- | ------------------------------- |
// | HOF      | Higher Order Function           |
// | Works on | Functions as arguments/return   |
// | Examples | map, filter, reduce, setTimeout |
// | Benefit  | Clean, readable, reusable code  |

// ---

// # ⭐ Real-World Example

// **setTimeout** bhi ek HOF hai:

// ```javascript
// setTimeout(function(){
//    console.log("Executed after 2 sec");
// }, 2000);
// ```

// Kyuki ye ek function ko argument me leta hai → **HOF**

// ---

// Agar chaho to mai tumhe **HOF par interview-level questions** bhi de sakta hoon.


// class - 20  Array and Objects

// Raj, chalo **Array** aur **Objects** ko bilkul simple Hinglish + real life examples ke saath samajhte hain 👇🔥
// Ye JavaScript ke MOST IMPORTANT topics hain — har project me use hote hain (frontend, backend, MERN, sab me).

// ---

// # ⭐ **INTRODUCTION TO ARRAY in JavaScript**

// ### 👉 **Array ek list hoti hai jisme multiple values ko ek sath store karte hain.**

// Jaise ek dabba jis me tum bahut saari items rakh sakte ho.

// ### 📌 Example in Real Life

// Shopping bag me:

// * Milk
// * Bread
// * Butter

// Ye sab ek bag me — ye hi array ka concept hai.

// ---

// # 🟢 **JavaScript Array Example**

// ```javascript
// let fruits = ["Apple", "Banana", "Mango"];
// ```

// ### ✔ Array ki khas baat:

// 1. **Index based** hota hai
// 2. 0 se start hota hai
// 3. Mixed data types store kar sakte ho

// ---

// # ⭐ **Array Index Example**

// ```javascript
// console.log(fruits[0]); // Apple
// console.log(fruits[2]); // Mango
// ```

// ---

// # 🟣 **Array me different type ki values bhi ho sakti hain**

// ```javascript
// let data = [10, "Raj", true, { city: "Delhi" }];
// ```

// ---

// # ⭐ **Common Array Use Cases**

// * List of users
// * List of products
// * List of messages
// * Todo task list
// * Storing multiple responses

// ---

// ---

// # ⭐ **INTRODUCTION TO OBJECT in JavaScript**

// ### 👉 **Object ek collection hota hai KEY–VALUE pairs ka.**

// Yaani data ko structure me store karne ka best way.

// ### 📌 Real life example:

// **Tumhara Aadhaar card** —

// * name: Raj
// * age: 21
// * city: Satna
// * phone: 9753…

// Yeh sab object jaisa hi format hai.

// ---

// # 🟢 **JavaScript Object Example**

// ```javascript
// let person = {
//   name: "Raj",
//   age: 21,
//   city: "Satna"
// };
// ```

// ### ✔ Object me data **key : value** form me hota hai

// ---

// # ⭐ **Accessing Object Values**

// ```javascript
// console.log(person.name);  // Raj
// console.log(person["city"]); // Satna
// ```

// ---

// # ⭐ **Why Objects are Important?**

// * Real-world data ko represent karte hain
// * API se jo data aata hai wo mostly **objects/JSON** me hota hai
// * Backend me database data bhi objects jaisa hota hai
// * React me **state** bhi objects me hota hai

// ---

// # 🔥 **Array vs Object — Simple Difference**

// | Array                        | Object                 |
// | ---------------------------- | ---------------------- |
// | List of values               | Structured data        |
// | Index-based                  | Key-based              |
// | Example: ["Apple", "Banana"] | {name: "Raj", age: 21} |

// ---

// # 🟧 **Array inside Object Example**

// ```javascript
// let student = {
//   name: "Raj",
//   skills: ["HTML", "CSS", "JS"]
// };
// ```

// ---

// # 🟩 **Object inside Array Example**

// ```javascript
// let users = [
//   { name: "Raj", age: 21 },
//   { name: "Sonam", age: 20 }
// ];
// ```

// Backend/API me mostly ye hi format hota hai.

// ---

// # ⭐ Super Simple Summary

// ## **Array = list of values**

// Example:

// ```javascript
// let colors = ["red", "blue", "green"];
// ```

// ## **Object = key-value data**

// Example:

// ```javascript
// let car = { brand: "BMW", color: "black" };
// ```

// ---

// Agar chaho to mai tumhe **array methods + object methods + practice questions** bhi de sakta hoon.







// class-21    



// console.log("hellow world")
// console.log("heelo raj")
// console.warn("hellow world")
 
// console.group("Aaj ka hisaab");
//     console.log("daal chaawal ");
//   console.log("neebu paani 20");
//   console.log("paani puri");
// console.groupEnd();


// const obj = {
//     name: "harsh",
//     age: 26 ,
//     email: "harsh@gmail.com"
// };

// obj.age = 32;
// console.log(obj)

// let str = "javaScript";
// console.log(str.indexOf("Script") !== -1);



// for (let i =10;i>-1; i--){
//     console.log(i)
// }


// let num =3;
// while (num <-30){
//     console.log(num);
//     num +=3;
// }

// console.log("Sum", sum);  //   5050




for (let i =1; i<=5; i++){
    let stars ="";

    for (let j=1 ; j <=i; j++) {
        stars += "*";
    }


    console.log(stars);
}


console.log("hello sonam")


document.getElementById("btn").addEventListener("click", function() {
    document.getElementById("msg").innerText = "You clicked the button!";
});







// One short video Javascript
  

// word vs keywrod

// chacha = word 
// for = keyword

// keyword = if else var let.............
// let var const =  


// variaable =     

// hoisting = variable and functions are hoisted which means their declaration is moved 
// on the top of code 


// types of js = primitive and reference 


// primitives = Number, string, null, undefined, boolean
// references = [] () {} 
//  aisi koi bhi value jisko copy karne par real copy nahi hota, balki us main value ka reference pass ho jaata hai, use hum reference value kahte hai, aur jiska copy karne par real copy ho jaaye wo value primitive type value 

var a = 12;
var b = a;
b = b+2;


var a = [12,13];
var b = a;
b.pop();
 

//   jab bhi bat agar magar par aayegi, yaa fir baat ayegi aisa hua to ye karo waisa hua to wo karo   

 consditions

// if
// else
// else-if 

// Loops - for, while   

Function -  function ka matlab aap kuch code ko likh kar koi naam de sakte ho

// Function mainly teen kaam ke liye hote hai 

// jab aapka aap turant  nhi chalana chaahte futere mei chalaana chahte hai 

// 2)  jab apne code ko reuse karna chahte hai

// 2) jab aap code chalana chaahte ho har baar with different data 




