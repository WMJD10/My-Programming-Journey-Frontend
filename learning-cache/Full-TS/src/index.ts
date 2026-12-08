// console.log(Math.floor(15.5));

// This Wont be able to see


// // Error
// let num = 10;
// num = "MJD"
// console.log(num)

// let age = "40";
// let age = 40;

//   if (age > 30) {
    
//     console.log("Good")
    
//   } else {
    
//     console.log(age.repeat(3))
    
//   }


/*
  Type Annotations || Signature
  -- Indicate The Data Type Of Variables
  -- Indicate The Data Type Of Functions Input/Output
  -- Objects, etc.

  - Why We Use It ?
  - Is It Mandatory ?
  - What Happen If We Didn't Use It ?
*/

// let theName = "Elzero";
// let theAge: number = 40;
// let hire: boolean = true;
// let all: any = "Elzero Web School";
// let allVars; // Any

// theName = "Osama";
// all = 100;

// function add(n1: number, n2: number) {
//   return n1 + n2;
// }

// console.log(add(10, 20));
// console.log(typeof add(10, 20));

// function add(n1, n2) {
//   return n1 + n2;
// }

// console.log(add(10, "20"));
// console.log(typeof add(10, "20"));


/*
  Type Annotations With Arrays
*/

// let all: string | number | boolean = "Osama";

// all = "A";
// all = 100;
// all = true;

// let myFriends: string[] = ["Osama", "Ahmed", "Sayed"];

// for (let i = 0; i < myFriends.length; i++) {

//   console.log(myFriends[i].repeat(2))

// }


/*
  Type Annotations With Multidimensional Arrays
*/

// let arrayOne: number[] = [1, 2, 3, 4, 5];
// let arrayTwo: string[] = ["A", "B", "C"];
// let arrayThree: (string | number)[] = [1, 2, 3, 4, "A", "B", "C"];

// // let arrayFour: = [1, 2, 3, 4, "A", "B", ["C", "D"], true, false];
// let arrayFour: (string | number | string[] | boolean)[] = [1, 2, 3, 4, "A", "B", ["C", "D"], true, false];


/*
  Type Annotations With Functions

  - noImplicitAny

  - noImplicitReturns
  --- Will Check All Code Paths In A Function To Ensure They Return A Value

  - noUnusedLocals
  --- Report Errors On Unused Local Variables

  - noUnusedParameters
  --- Report Errors On Unused Parameters In Functions.
*/

// let showMsg = true;

// function showDetails(name: string, age: number, salary: number) : string {
//   // let test = 10
//   if (showMsg) {
//     return `Hello ${name} , your age is ${age} and your Salary is ${salary}`
//   }
//   return `Nothing to see`
// }

// console.log(showDetails("MJd", 16, 1000));


/*
  Function
  - Optional and Default Parameters

  - In JavaScript, Every Parameter Is Optional => "undefined" If You Didn't Use It
  - "?" Optional Parameter
*/

// function showData(name?: string, age?: number, country?: string) {
//   return `${name} - ${age} - ${country}`;
// }

// console.log(showData("MJD"));


/*
  Function
  - Rest Parameter
  - What About Float => All Is Under Type Number
*/

// function addAll(...nums: number[]) : number {

//   let result = 0;
  
//   // for (let i = 0; i < nums.length; i++) {
    
//   //   result += nums[i]
    
//   // }

//   nums.forEach((num) => result += num);

//   return result;

// }

// console.log(addAll(10, 20, 30 , 100, 10.5, +true)); // 171.5 


/*
  Function
  - Anonymous Function
  - Arrow Function
*/

// const add = function(num1: number, num2: number) : number {
//   return num1 + num2;
// }

// console.log(add(10, 20))

// const addWArrow = (num1: number, num2: number) : number => num1 + num2

// console.log(addWArrow(10, 20))


/*
  Data Types
  - Type Alias
*/

// type st = string;

// let theName: st = "MMM"
// theName = "MJ"
// // theName = 0

// type standnum = string | number

// let all: standnum = 10
// all = "MK"
// all = 100
// // all = true


/*
  Data Types
  - Advanced Type Alias
*/

// type Buttons = {
//   up: string,
//   right: string,
//   down: string,
//   left: string
// }

// type last = Buttons & {
//   x: boolean
// }

// function getActions(btns: last) {
//   console.log(`Action For Button up is ${btns.up}`)
//   console.log(`Action For Button right is ${btns.right}`)
//   console.log(`Action For Button down is ${btns.down}`)
//   console.log(`Action For Button left is ${btns.left}`)
// }

// getActions({
//   up: "Jump", right: "Go Right", down: "Go Down", left: "Go Left",
//   x: false
// })


/*
  Data Types
  - Literal Types
*/

// type nums = 0 | 1 | -1;

// function compare(num1:number, num2:number) : nums {
//   if (num1 === num2) {
//     return 0
//   } else if (num1 > num2) {
//     return 1
//   } else {
//     return -1
//   }
// }


// console.log(compare(20, 20)) // 0
// console.log(compare(20, 15)) // 1
// console.log(compare(20, 30)) // -1

// // let myNumber: nums = 100


/*
  Data Types
  - Tuple
  --- Is Another Sort Of Array Type
  --- We knows Exactly How Many Elements It Contains
  --- We Knows Which Types It Contains At Specific Positions
*/

// let article: readonly [number, string, boolean] = [11, "Title One", true];
// article = [12, "Title Two", false];
// // article.push(100);
// console.log(article);

// const [id, title, published] = article;
// console.log(id);
// console.log(title);
// console.log(published);


/*
  Data Types
  - Void
  --- Function That Will Return Nothing
  --- Function In JavaScript That Not Return A Value Will Show undefined
  --- undefined is not void
  - Never
  --- Return Type Never Returns
  --- The Function Doesn't Have A Normal Completion
  --- It Throws An Error Or Never Finishes Running At All "Infinite Loop"
*/

// // Void => No Value returned
// function logging(msg: string) : void {
//   console.log(msg)
//   // return msg
//   return
// }

// console.log(logging("I'm A MSG"))
// console.log("Test")

// // Never => NO 'return'
// const fail = (msg: string) => {
//   throw new Error(msg);
//   // return
// }

// function alwaysLog(name:string) : never {
//   while (true) {
//     console.log(name);
//   }
//   // return // Problem
// }

// alwaysLog("MJD")
// // console.log("Test") // Unreachable



