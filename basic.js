var x = 5;
let y = 10;
const z = x + y;

x = 105;
y = 110;

console.log(x + y + z);

var name = "Alice";
var greeting = "Hello," + name + "!";
console.log(greeting);

const Y = 30;
console.log(Y);

const elsoszam = 100;
console.log(elsoszam);

{
  console.log(y);
  const LocalVar = "I am local";
  var globalVar = "I am global";
}

console.log(globalVar);

const bigint1 = 124n;
console.log(bigint1);

const myBool = false;
console.log(myBool);

const myObj = { key1: 2, key2: "str2" };
console.log(myObj);
console.log(myObj.key1);
myObj.key2 = "modositott string";
console.log(myObj.key2);
