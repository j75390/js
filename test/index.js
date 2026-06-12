let age = 25;
age = 27;
const birthYear = 1999
let city = '서울', country = "대한민국", game = '게임'
game = '롤'



console.log('age: ', age);
console.log('birthYear: ', birthYear);
console.log('city: ', city);
console.log('country: ', country);
console.log('game: ', game);

let x = 10;
x = "Hello"

let num = 42;
let pi = 3.14;
let name = "gildong";
let isStudent = true;
let nothing;
let empty = null
let big = 12345678902132121424n;
let unique = Symbol("id");

console.log('num: ', num);
console.log('pi: ', pi);
console.log('name: ', name);
console.log('isStudent: ', isStudent);
console.log('nothing: ', nothing);
console.log('empty: ', empty);
console.log('big: ', big);
console.log('unique: ', unique);

let fruits = ["사과", "바나나", "포도"];
let person = { name: "gildong", age: 25};
let greet = function(){
    console.log("안녕하세요!");
}

console.log('fruits', fruits)
console.log('person', person)
console.log('greet', greet)

let greeting = `안녕하세요, ${name}님!`;

let result = document.getElementById("result");

result.innerHTML = `
나이 : ${age}<br>
도시 : ${city}<br>
게임 : ${game}<br>
num : ${num}<br>
pi : ${pi}<br>
name : ${name}<br>
isStudent : ${isStudent}<br>
nothing : ${nothing}<br>
empty : ${empty}<br>
big : ${big.toString()}<br>
unique : ${unique.toString()}<br>
greeting : ${greeting}<br>
`;