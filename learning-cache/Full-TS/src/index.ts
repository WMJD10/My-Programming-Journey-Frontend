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


/*
  Data Types
  - Enums => Enumerations
  --- Allow Us To Declare A Set Of Named Constants
  --- Used For Logical Grouping Collection Of Constants "Collection Of Related Values"
  --- It Organize Your Code
  --- By Default Enums Are Number-Based, First Element Is 0
  --- Theres A Numeric Enums
  --- Theres A String-Based Enums
  --- Theres Heterogeneous Enums [String + Number]

  Data Types
  - Enums => Enumerations
  --- Enum Can Refer To Other Enum
  --- Enum Can Refer To Same Enum
  --- Enum Can Have Calculations
  --- Enum Can Have Functions
*/

// // const KIDS = 15;
// // const EASY = 9;
// // const MEDIUM = 6;
// // const HARD = 3;

// function getHardLvl() : number {
//   return 3;
// }

// enum Kids {
//   Five = 25,
//   Seven = 20,
//   Ten = 15,
// }

// enum level {
//   // Insane, OK because it'll Give it 0 automatically
//   Kid = Kids.Ten,
//   Easy = 9,
//   Medium = Easy - 3,
//   Hard = getHardLvl(),
//   // Easy = 9,
//   // Medium = Easy,  OK
//   // But
//   // Easy = Medium,
//   // Medium = 6,  N'T OK
//   // Insane must have initializer
//   // Insane = 2 OK
// }


// let lvl : string = "Hard";

// if (lvl = "Hard") {
//   console.log(`The LVL is ${lvl} , You'r Time is ${level.Hard}-sec`);
// }


/*
  Data Types
  - Type Assertions
  --- Sometime Compiler Doesn't Know The Information We Do
  --- TypeScript Is Not Performing Any Check To Make Sure Type Assertion Is Valid
*/

// // // let myImg = document.getElementById("my-img")
// // // let myImg = document.getElementById("my-img") as HTMLImageElement
// // // let myImg = document.getElementById("my-img") as HTMLInputElement
// // // console.log(myImg.href); No href for InputE

// // let myImg = <HTMLImageElement> document.getElementById("my-img")
// // console.log(myImg.src);
// // // console.log(myImg.value); No Value for ImgE

// // let data: any = 1000 error after U run the code because of 'data "as string"'
// let data: any = "1000"
// console.log((data as string).repeat(2));


/*
  Data Types
  - Union And Intersection Types
  --- Union Type
  ------ The | Symbol Is Used To Create The Union => "Or"

  --- Intersection Type
  ------ Is A Type That Combines Several Types Into One
  ------ The & Symbol Is Used To Create An Intersection => "And"

  --- If A Union Is An OR, Then An Intersection Is An AND.
*/

// let all: number | string = 100;

// type A = {
//   one : string,
//   two : number,
//   three : boolean
// }

// type B = A & {
//   four : number,
// }

// type C = {
//   five : boolean
// }

// type mix = A & C

// function getActions(btns:mix) {
//   console.log(`Hello ${btns.one}`);
//   console.log(`Hello ${btns.two}`);
//   console.log(`Hello ${btns.three}`);
//   console.log(`Hello ${btns.five}`);
// }

// getActions({one: "string", two: 100, three: true, five: false})


/*
  Type Annotations With Object
*/

// let myObject: {
//   userName: string,
//   readonly id: number,
//   hire?: boolean,
//   skills: {
//     one: string,
//     two: string,
//   }
// } = {
//   userName: "MJD",
//   id: 100,
//   // hire: true,
//   skills: {
//     one: "JS",
//     two: "CSS"
//   }
// };

// myObject.userName = "Me"
// // myObject.id = 101 Error , readonly
// myObject.hire = false

// console.log(myObject.userName);
// console.log(myObject.id);
// console.log(myObject.hire);
// console.log(myObject.skills.one);


/*
  Interface
  - Interface Declaration
  --- Serve Like Types
  --- The Interface Describes The Shape Of An Object
  --- It Defines The Syntax To Follow

  --- Use With Object
  --- Use With Function
  --- Use Read Only And Optional Operator

  Interface
  - Interface Method And Parameters
*/

// interface User {
//   id: number,
//   readonly username: string,
//   country?: string,
//   sayHello?(): string,
//   sayWelcome?: () => string,
//   getDouble?(num: number): number
// }

// let user: User = {
//   id : 100,
//   username : "MJD",
//   // country : "IQ"
//   sayHello() {
//     return `Hello ${this.username}`
//   },
//   sayWelcome() {
//     return `Welcome ${this.username}`
//   },
//   getDouble(n) {
//     return n * 2
//   },
// }

// // user.username = "MM" , Cannot assign to 'username' because it is a read-only property
// user.id = 24

// console.log(user);

// function getData(data:User) {
//   console.log(`Id is ${data.id}`);
//   console.log(`Username is ${data.username}`);
//   console.log(`Country is ${data.country}`);
//   console.log(user.sayHello?.());
//   console.log(user.sayWelcome?.());
//   console.log(user.getDouble?.(13));
// }

// // getData({ id: 200, username: "MM", country: "USA",})
// getData(user)


/*
  Interface
  - ReOpen The Interface And Use Cases
*/

// // Home page
// interface Settings {
//   theme? : boolean;
//   readonly font : string;
// }

// // Articles page
// interface Settings {
//   sidebar? : boolean;
// }

// // Contact page
// interface Settings {
//   external? : boolean;
// }

// let usersettings : Settings = {
//   theme : true,
//   font : "Cairo",
//   sidebar : false,
//   external : true,
// }


/*
  Interface
  - Extending Interfaces
*/

// interface User {
//   id: number;
//   username: string;
//   country: string;
// }

// interface Moderator {
//   role: string | number,
// }

// interface Admin extends User, Moderator{
//   protect: boolean,
// }

// let user: Admin = {
//   id: 100,
//   username: "MJD",
//   country: "IQ",
//   role: "Mod",
//   protect: true,
// }

// console.log(user.id);


/*
  Interface
  - Interface vs Type Aliases
  - Take A Look On HTMLElement Interface
*/

// let el = document.getElementById("id") as HTMLElement;

// // Home page
// type Settings = {
//   readonly theme: boolean;
//   font: string;
//   sidebar: boolean;
//   external: boolean;
// }

// let userSettings: Settings = {
//   theme: true,
//   font: "Open Sans",
//   sidebar: false,
//   external: true,
// }


/*
Type Annotations With Class

  Class
  - Data Access Modifiers & Parameters Properties
  --- Public
  ------ All Members Of A Class In TypeScript Are Public
  ------ All Public Members Can Be Accessed Anywhere Without Any Restrictions
  --- Private
  ------ Members Are Visible Only To That Class And Are Not Accessible Outside The Class
  --- Protected
  ------ Same Like Private But Can Be Accessed Using The Deriving Class

  - TypeScript Is A Layer On Top Of JavaScript
  - It Should Remove All Annotations And Although Access Modifiers "Private For Example"

  Class
  - Get And Set Accessors
*/

// class User {
//   public get username(): string {
//     return this._username;
//   }
//   public set username(value: string) {
//     this._username = value;
//   }
//   msg: () => string;
//   constructor(private _username: string, public salary: number, public readonly address: string) {
//     this.msg = function () {
//       return `Hello ${this._username}, You'r Salary Is ${this.salary}`
//     }
//   }
//   sayMsg() {
//     return `Hello ${this._username}, You'r Salary Is ${this.salary}`
//   }
//   // get username() : string {
//   //   return this._username
//   // }

//   // set username(v : string) {
//   //   this._username = v;
//   // } Or by => R-click on the property then Refactor then generate 'get' & 'set'....
// }

// let userOne = new User("MJD", 1000, "Erbil")

// console.log(userOne.username);
// userOne.username = "ME"
// console.log(userOne.username);
// console.log(userOne.salary);
// console.log(userOne.msg()); // Property
// console.log(userOne.sayMsg()); // Method


/*
  Class
  - Static Members
  --- Don't Use "name, length, call"
*/

// class User {
//   private static created: number = 0;
//   static getCount() : void {
//     console.log(`${this.created} Object Created`);

//   }
//   constructor(public username: string) {
//     User.created++;
//   }
// }

// let u1 = new User("MJD");
// let u2 = new User("MJD2");
// let u3 = new User("MJD3");
// // console.log(User.created);
// User.getCount()
// // Same Idea of getter


/*
  Class
  - Implement Interface
*/

// interface Settings {
//   theme: boolean;
//   font?: string;
//   save(): void
// }

// class User implements Settings {

//   constructor(public username: string, public theme: boolean, public font: string) {}
//   save(): void {
//     console.log('saved');
//   }
//   update(): void {
//     console.log('Updated');
//   }
// }

// let userOne = new User("MJD", true, "Open Sana")

// console.log(userOne.username);
// console.log(userOne.font);

// userOne.save()
// userOne.update()


/*
  Class
  - Abstract Classes And Members
  --- We Cannot Create An Instance Of An Abstract Class
*/

// abstract class Food {
//   constructor(public title: string) {}
//   abstract getCockingTime() : void;
// }

// class Pizza extends Food {
//   constructor(title: string, public price: number) {
//     super(title)
//   }
//   getCockingTime(): void {
//     console.log(`Cocking Time for Pizza is 12 min`);

//   }
// }

// class Burger extends Food {
//   constructor(title: string, public price: number) {
//     super(title)
//   }
//   getCockingTime(): void {
//     console.log(`Cocking Time for Burger is 8 min`);

//   }
// }

// let pizzaOne = new Pizza("Meet Pizza", 15)

// console.log(pizzaOne.title);
// console.log(pizzaOne.price);

// pizzaOne.getCockingTime()


/*
  Class
  - Polymorphism & Method Override

  - Polymorphism
  --- Classes Have The Same Methods But Different Implementations

  - Method Override
  --- Allowing Child Class To Provide Implementation Of A Method In Parent Class
  --- A Method In Child Class Must Have Same Name As Parent Class

  --- noImplicitOverride
*/

// class Player {
//   constructor(public name: string) {}
//   attack() : void {
//     console.log("Attacking");
//   }
// }

// class Amazon extends Player {
//   constructor(name: string, public spears: number) {
//     super(name);
//   }
//   override attack(): void {
//     // super.attack();
//     console.log("Attacking With Spear");
//     this.spears -= 1;
//   }
// }

// class Barbarian extends Player {
//   constructor(name: string, public axeDurability: number) {
//     super(name);
//   }
//   override attack(): void {
//     // super.attack();
//     console.log("Attacking With Axe");
//     this.axeDurability -= 1;
//   }
// }

// let barOne = new Barbarian("Elzero", 100);

// console.log(barOne.name);
// barOne.attack();
// console.log(barOne.axeDurability);


/*
  Generics
  - Help Write A Reusable Code
  - Allow To Pass Type As A Parameter To Another Type
  - You Will Be Able To Deal With Multiple Types Without Using ": Any Type"
  - We Can Create:
  --- Generic Classes
  --- Generic Functions
  --- Generic Methods
  --- Generic Interfaces
*/

// function returnNumber(val: number) : number {
//   return val;
// }

// function returnString(val: string) : string {
//   return val;
// }

// function returnBoolean(val: boolean) : boolean {
//   return val;
// }

// console.log(returnNumber(100));
// console.log(returnString("MMM"));
// console.log(returnBoolean(true));

// // Reuseable
// function returnType<T>(val: T) : T {
//   return val;
// }

// console.log(returnType<number>(100));
// console.log(returnType<string>("MMM"));
// console.log(returnType<boolean>(true));
// console.log(returnType<number[]>([1, 2, 3, 4]));


/*
  Generics
  - Arrow Function
  - Multiple Types
  - Discussion
*/

// function returnType<T>(val: T): T {
//   return val;
// }

// console.log(returnType<number>(100));
// console.log(returnType<string>("Elzero"));

// const returnTypeArrowSyntax = <T>(val: T): T => val

// console.log(returnTypeArrowSyntax<number>(100));
// console.log(returnTypeArrowSyntax<string>("Elzero"));

// function testType<T>(val: T): string {
//   return `The Value Is ${val}, The Type of it Is ${typeof val}`;
// }

// console.log(testType<number>(100));
// console.log(testType<string>("Elzero"));

// function multipleType<T, s>(val1: T, val2: s): string {
//   return `The First Value Is ${val1}, Second Value Is ${val2}`;
// }

// console.log(multipleType<number, string>(100, "MM"));
// console.log(multipleType<string, boolean>("Elzero", true));


/*
  Generics
  - Classes
*/

class User<T = string> {
  constructor(public val: T) {}
  show(msg: T): void {
    console.log(`${msg} - ${this.val}`);
  }
}

let user1 = new User("SSR")
console.log(user1.val);
user1.show("message")

let user2 = new User<number | string>(100)
console.log(user2.val);
user2.show("Message")


/*
  Generics
  - Classes And Interfaces
*/

interface Book {
  itemType: string;
  title: string;
  isbn: number;
}

interface Game {
  itemType: string;
  title: string;
  style: string;
  price: number
}

class Collection<T> {
  public data: T[] = [];
  add(item: T): void {
    this.data.push(item);
  }
}

let itemOne = new Collection<Book>()
itemOne.add({itemType: "Book", title: "Atomic H", isbn: 150510})
itemOne.add({itemType: "Book", title: "12 weeks", isbn: 56505460})
console.log(itemOne);

let itemTwo = new Collection<Game>()
itemTwo.add({itemType: "Game", title: "Uncharted", style: "Action", price: 40})
console.log(itemTwo);

/*

  The End
  - Practice
  - JSDocs
  - TsConfig

  9/12

*/