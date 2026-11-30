// zavd 1
console.log("Hello, World!");

// zavd 2
const name = "Margo";
let age = 16;
let averageGrade = 10.5;
const isStudent = true;

let emptyVariable;
let nullVariable = null;
let bigNumber = 12345678901234567890n;
let uniqueId = Symbol("id");

console.log("name:", name, typeof name);
console.log("age:", age, typeof age);
console.log("averageGrade:", averageGrade, typeof averageGrade);
console.log("isStudent:", isStudent, typeof isStudent);
console.log("emptyVariable:", emptyVariable, typeof emptyVariable);
console.log("nullVariable:", nullVariable, typeof nullVariable);
console.log("BigInt:", bigNumber, typeof bigNumber);
console.log("Symbol:", uniqueId, typeof uniqueId);

// zavd 3

let value1 = "125";
console.log(value1, typeof value1, Number(value1), typeof Number(value1));

let value2 = "15.75";
console.log(value2, typeof value2, Number(value2), typeof Number(value2));

let value3 = 250;
console.log(value3, typeof value3, String(value3), typeof String(value3));

let value4 = true;
console.log(value4, typeof value4, String(value4), typeof String(value4));

let value5 = "false";
console.log(value5, typeof value5, Boolean(value5), typeof Boolean(value5));

let value6 = 0;
console.log(value6, typeof value6, Boolean(value6), typeof Boolean(value6));

let value7 = 1;
console.log(value7, typeof value7, Boolean(value7), typeof Boolean(value7));

let value8 = null;
console.log(value8, typeof value8, Number(value8), typeof Number(value8));

let value9 = "45px";
console.log(value9, typeof value9, Number(value9), typeof Number(value9));

let value10 = "12.5kg";
console.log(value10, typeof value10, Number(value10), typeof Number(value10));


// zavd 4
let num1 = "25";
let num2 = "5";

let sum = Number(num1) + Number(num2);
let difference = Number(num1) - Number(num2);
let multiplication = Number(num1) * Number(num2);

console.log("suma:", sum);
console.log("riznutsya:", difference);
console.log("dobutok:", multiplication);

let stringResult = num1 + num2;
console.log("bez peretvorennya:", stringResult);


// zavd 5
console.log('Number("hello"):', Number("hello"));
console.log('Number(""):', Number(""));
console.log('Boolean("0"):', Boolean("0"));
console.log('Boolean(""):', Boolean(""));
console.log('String(null):', String(null));
console.log('"10" + 5:', "10" + 5);
console.log('"10" - 5:', "10" - 5);
console.log("typeof null:", typeof null);