// string
const firstName = "Parth Yadav";
const city = 'Mumbai';
const course = 'JavaScript';
console.log(firstName);//Priti
console.log(city); //mumbai
console.log(typeof firstName);// string
// even digit becomes a string when placed inside the quotes.
const age = '24';
console.log(typeof age);// string
const name = "Shaurya Yadav";
const marks = 99;
console.log(`${name} scored ${marks} marks.`);
// this is called template literal

//2. number -> integers and decimals
const age1 = 24;
const percentage = 85.5;
const tempareture = -5;

console.log(typeof age1);// number
console.log(typeof percentage);//number
console.log(typeof tempareture);//number
//3. Boolean = true & false
//4. Undefined - no value assigned yet
let result;
console.log(result);
console.log(typeof result);

//5. Null -> intentional absence of a value
let selectedStudent = null;
console.log(selectedStudent);
//now 
selectedStudent = "PRITI";
console.log(selectedStudent);

//6. BigInt -> integers beyond number's safe range
console.log(Number.MAX_SAFE_INTEGER);
//BigInt represents integers, not decimals.
const largeNumber = 9007199254740993n;

console.log(typeof largeNumber); // bigint
console.log(largeNumber + 2n);    // 9007199254740995n
//7. Symbole -> a unique value;
const firstId = Symbol("id");
const secondId = Symbol("id");
console.log(typeof firstId);
console.log(firstId === secondId);