//FUNCTION AND METHODS
//FUNCTIONS: BLOCK OF CODE THAT PERFROMS A SPECIFIC TASK, CAN BE INVOKED WHENEVER NEEDED. EX -> .log(),.toUpperCase() etc.
//create own function

function myfunc() {
  console.log("hello world");
}
myfunc(); //call the function or invock the function

function myfunction(msg, n) {
  //parameter -> input
  console.log(msg, n);
}
myfunction("i love js", 100);

//function -> two number sum
function sum(x, y) {
  //function parameter ->> like local variable of function ->  limit block scope
  s = x + y;
  console.log(x);
  return s;
}
let val = sum(3, 4);
console.log(val);

//arrow functions
//sum function

function sum_1(a, b) {
  return a + b;
}

//multiplication function

function mul(a, b) {
  return a * b;
}

//but for arrow function:

const arrowsum = (a, b) => {
  console.log(a + b);
  console.log(a * b);
};
arrowsum(2, 2);

//👉question: CREATE A FUNCTION USING THE FUNCTION KEYWORD THAT TAKES A STRING AS AN ARGUMENT & RETURNS THE NUMBER OF VOWELS IN THE STRING.

function countvowels(str) {
  let count = 0;
  for (let char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
}

//👉question: CREATE A ARROW FUNCTION TO PERFORM THE SAME TASK.

const counvow = (str) => {
    let count = 0;
  for (let char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;};

  //FOR-EACH LOOP IN ARRAYS(callback function):this is a higher order function

  let arr = ["pune","bangalore","kolkata"];
  arr.forEach((val,idx,arr) => {
    console.log(val.toUpperCase(),idx,arr);
    });

//👉QUESTION: FOR A GIVEN ARRAY OF NUMBERS,PRINT THE SQUARE OF EACH VALUE USING THE FOREACH LOOP:

let arrnum=[11,22,33,44,55];
arrnum.forEach((val) => {
    val_1=val*val;
    console.log(val_1)
});

//SOME MORE ARRAY METHODS
//🔴IMPORTANT: MAP METHOD
// CREATES A NEW ARRAY WITH THE RESULTS OS SOME QUESTIONS. THE VSLUE ITS CALLBACK RETURNS ARE USED TO FROM NEW ARRAY.
let nums = [11,33,44,55];
let newArr = nums.map((val) => {
    return val * 2;
});
console.log(newArr);

//FILTER METHOD
//CREATES A NEW ARRAY OF ELEMENTS THAT GIVE TRUE FOR A CONDITION/FILTER.

let ARRAY=[1,2,3,4,5,6,7,8];
let evenarray= ARRAY.filter((val) => {
    return val%2===0;
});
console.log(evenarray)

//REDUCE METHOD
//PERFROMS SOME OPERATIONS & REDUCES THE ARRAY TO A SINGLE VALUE.IT RETURNS THAT SINGLE VALUE.

let rr01 =[1,2,3,4]
const output = rr01.reduce((res,curr) => {
    return res+curr;
})
console.log(output);

//PRINT THE LARGEST NUMBER IN A ARRAY.

let Arr01 =[1,2,3,4]
const output_01 = Arr01.reduce((res,curr) => {
    return res>curr ? res : curr;
})
console.log(output_01);

//👉question 01: WE ARE GIVEN ARRAY OF MARKS OF STUDENTS. FILTER OUT OF THE MARKS OF STUDENT THAT SCORED 90+.
let marks=[88,97,36,76,92,67,93,78,94];
let toppers = marks.filter((val) => {
    return val>=90;
});
console.log(toppers);

//👉question 02: TAKE A NUMBER N AS INPUT FROM USER. CREATE AN ARRAY OF NUMBERS FROM 1 TO N.
// 1. USE THE REDUCE METHOD TO CALCULATE SUM OF ALL NUMBERS IN THE ARRAY.
// 2. USE THE REDUCE METHOD TO CALCULATE PRODUCT OF ALL NUMBERS IN THE ARRAY.

let number = prompt("nth number is:");
let arr_02 = [];
for(let i=1;i<=number;i++){
    arr_02[i-1] =i;
}
//1.
let output_02 = arr_02.reduce((result,current) => {
    return result+current;
});
console.log(output_02);
//2.
let output_03 = arr_02.reduce((result,current) => {
    return result*current;
});
console.log(output_03);











