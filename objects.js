//                1-Homework: Books
book = {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,
    address: {
        city: "Tashkent",
        library_name: "PDP Coworking"
    }
}
// console.log(book.title);
// console.log(book.author);
// console.log(book.year);
// console.log(book.address.city);
// console.log(book.address.library_name);
console.log(book['title']);
console.log(book['author']);
console.log(book['year']);
console.log(book['address']['city']);
console.log(book['address']['library_name']);


//           2-Homework: Mini market
const fruits = ['apple','banana','cherry','kiwi','orange']
const prices = [12000,8000,10000,25000,18000]
prices.sort((a, b) => a-b)
console.log(prices);

const filterValues = price => price > 10000
const filteredValues = prices.filter(filterValues)
console.log(filteredValues)

const findValue = price => price == 25000
const foundValue = prices.find(findValue)
console.log(foundValue);


//              3-Homework: Employees

employee = {
    firstName: "Abubakr",
    lastName: "Muxtorov",
    salary: 1000,
    greeting: function() {
        console.log(`Assalomu alaykum, mening ismim ` + this.firstName);
    }
}
employee.greeting()


//     push()
// const oldSalaries = [600, 820, 1450];
// let newSalaries = [];

// oldSalaries.forEach(function(salary) {
//     newSalaries.push(salary * 2);
// });

// console.log(newSalaries);

//    unshift()
// const oldSalaries = [600, 820, 1450];
// let newSalaries = [];

// oldSalaries.forEach(function(salary) {
//     newSalaries.unshift(salary * 2);
// });

// console.log(newSalaries);

//  pop()
// let oldSalaries = [600, 820, 1450];
// let newSalaries = [];

// while(oldSalaries.length > 0) {
//     let salary = oldSalaries.pop();
//     newSalaries.push(salary * 2);
// }

// console.log(newSalaries);

//  shift()
let oldSalaries = [600, 820, 1450];
let newSalaries = [];

while(oldSalaries.length > 0) {
    let salary = oldSalaries.shift();
    newSalaries.push(salary * 2);
}

console.log(newSalaries);


//      Keys of Employee object
console.log(Object.keys(employee));

//  Values of Employee object
console.log(Object.values(employee));








