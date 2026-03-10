'use strict';
// let ism = 'Ulugbek'
// console.log(ism);

// let familiya = 'Zokirov';
// console.log(familiya);

// let yosh = 20;
// console.log(yosh);

// let yosh = 20;
// console.log(yosh);

// let age = 23;
// let price = 19.99;
// console.log(age);
// console.log(price);

// let firstName = 'Ulugbek';
// console.log(firstName); 

// let isUser = false;
// console.log(isUser);

// let student;
// console.log(student);

// let id = Symbol('id');
// console.log(id);

// const alsoHuge = BigInt(87348748374874873874);
// console.log(alsoHuge);

// let age = 18;
// let firstName = 'Ulugbek'
// console.log(typeof firstName);
 
// let yosh = 23;
// console.log(yosh);
// yosh = 24;
// console.log(yosh); 


// var yosh = 23;
// console.log(yosh);

// ism = 'Ulugbek';
// console.log(ism);

// let ism = "Ulug'bek";
// let message = 'Salom ' + ism + ' !';
// console.log(message);

// let ism = "Ulug'bek";
// let message = `Salom ${ism} !`;  // using ``
// console.log(message);

// 9.Mantiqiy operatorlar

// const yosh = 19;
// const a = yosh > 18; // true
// const b = yosh < 20; // true

// // AND operatori
// console.log(a && b);

// // OR operatori
// console.log(a || b); //true

// // Not operatori
// console.log(!a); // false
// console.log(!b); // false


// const htmlPassed = false;
// const cssPassed = false;
// let message = '';

// if (htmlPassed && cssPassed) {
//     message = 'Siz Bootstrap kursini boshlashingiz mumkin!';
// } else if (htmlPassed || cssPassed) {
//     message = 'Iltimos ikkinchi kursni ham tugating!';
// } else {
//     message = 'Iltimos birinchi ikkala kursni tugatib chiqing!';
// }
// console.log(message)


// 10. Turni (type) o'zgartirish





//           Array methods

//   concat()
const array1 = [1, 4, 22]
const array2 = [2, 3, 5, 11]
const result = array1.concat(array2)
console.log(result);

//  find()
const findValue = number => number == 3
const foundValue = result.find(findValue)
console.log(foundValue);

//  filter()
const filterValues = number => number > 2;
const filteredValues = result.filter(filterValues)
console.log(filteredValues);

//  map()
const mapValues = number => number >= 5
const mappedValues = result.map(mapValues);
console.log(mappedValues)

// sort()
const sortValues = (number1, number2) => number1 - number2
result.sort()
console.log(result.sort(sortValues));

 
//         Objects
//  Object e'lon qilish (yaratish)
// const developer = {
//     name: "Ulug'bek",
//     age: 18
// }
// console.log(developer);

//  Bot (.) belgisidan foydalanib
const user1 = {
    name: "Ulug'bek",
    age: "18",
    major: "Programmer"
}
console.log(user1.name);
console.log(user1.age);

//  Qavs [] belgisidan foydalanib
const user2 = {
    name: "Kamron",
    age: "45",
    gender: 'Male'
}
console.log(user2['gender']);
console.log(user2['name']);

//  Nested objects

const developer = {
    name: "Akmal",
    age: 20,
    address: {
        country: 'Uzbekistan',
        city: 'Bukhara',
        house: 11
    }
}
console.log(developer.name);
console.log(developer.address.country);
console.log(developer.address.house);


//            Methods of objects
// const designer = {
//     name: "Javohir",
//     age: 17,
//     greeting: function() {
//         console.log("Hello!");  
//     }
// }
// designer.greeting()
// console.log(designer.age);


//   This method
const designer = {
    name: "Javohir",
    age: 17,
    greeting: function() {
        console.log(`Hello ` + this.name);  
        console.log(`Hello ${designer.name}!`);
        console.log('Hello' + designer.name);  
    }
}
designer.greeting()

//   Object.keys()
const product2 = {
    productName: 'Laptop',
    productPrice: 15000000
}
console.log(Object.keys(product2));

//   Objects.values()
const product3 = {
    productName: 'Laptop'
}



























