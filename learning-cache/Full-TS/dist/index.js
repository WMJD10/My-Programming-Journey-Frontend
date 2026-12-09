"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    val;
    constructor(val) {
        this.val = val;
    }
    show(msg) {
        console.log(`${msg} - ${this.val}`);
    }
}
let user1 = new User("SSR");
console.log(user1.val);
user1.show("message");
let user2 = new User(100);
console.log(user2.val);
user2.show("Message");
class Collection {
    data = [];
    add(item) {
        this.data.push(item);
    }
}
let itemOne = new Collection();
itemOne.add({ itemType: "Book", title: "Atomic H", isbn: 150510 });
itemOne.add({ itemType: "Book", title: "12 weeks", isbn: 56505460 });
console.log(itemOne);
let itemTwo = new Collection();
itemTwo.add({ itemType: "Game", title: "Uncharted", style: "Action", price: 40 });
console.log(itemTwo);
//# sourceMappingURL=index.js.map