var name = 'John';
var name = 'Doe';

console.log(name)

let firstName = 'Jane';
firstName = 'smith';
console.log(firstName);

let language = 'javascript';
// $language = 'python';

console.log(language);

// Data types

// Strings - text/anything that is enclosed in single('') or double ("") or double tick(``)
let school = 'Zindua';
let fruit = "mango";
let lastName = `max`;

console.log(typeof school);
console.log(typeof fruit);
console.log(typeof lastName);

let fullName = firstName + " " + lastName;
console.log(fullName);
let num1 = '45'



























// Number Methods 
let pi = 3.142;
console.log(pi.toFixed(2));
let pi2 = pi.toString();

console.log(typeof pi2);
console.log(Number.isInteger(pi));

// The Math object
console.log(Math.round(3.38383));
console.log(Math.floor(3.84858));
console.log(Math.ceil(3.576839));
console.log(Math.random());
console.log(Math.abs(-3.7));


let height = -30;
console.log(typeof height);

let noOfBooks = '30'
let sum = num1 + parseInt(noOfBooks);
console.log(typeof noOfBooks);
console.log(sum);

let noOfBooks2 = parseInt(noOfBooks);
console.log(typeof noOfBooks2);

console.log(40 + "20"); // conce





// Booleans

let istudent = true // Yes
let inAttendance = false // No

if (isStudent && inAttendance) {
    console.log('Welcome to the new module');
} else {
    console.log('Access Denied')
} 
;
// Falsy Values

   // false
   // 0
   // null
   // undefined
   // NaN


// Truthy Values
   // everything else that is not falsy
   // '0'
   // 'false'
   // [] empty array
   // {} empty object

// logical operators
   // && (AND) - returns true if both sides are true
   // || (OR) - returns true if at least one side is true


   // Undefined - declared but not assigned a value
   let studentName;
   studentName = 'James';

   console.log(studentName);

   // null
   let country = null;
   console.log(typeof country);

   // Objects
   let car = {
    model: 'sedan',
    year:2026,
    color:'silver',
    isElectric: true,
    mileage: 5000
   };

   console.log(car.color);

   let myShopping = [
    'sugar','maize flour','bread'
   ];

   console.log(myShopping);

   // Template literals

   let team = 'ManCity';
   let message = `Hi, is ${team} is still 4 points behind?`;

   console.log(message);

   let text = `My name is "Winstone".`;
   let text1 = 'Theyre usually early.';

console.log(text);

let text3 = `
this is
a multiline
string.
`;

console.log(text3)

// input
let name = prompt('Enter your Name');
let birthyear = prompt('Enter your BirthYear')

// clean name
name = name.trim();

// calculate
const currentyear = 2026
let age = currentyear - parseInt(birthyear);

//employee object
let employee = {
    name:Mark,
    birthyear:parseInt(birthyear),
    age:age
};

console.log(employee)