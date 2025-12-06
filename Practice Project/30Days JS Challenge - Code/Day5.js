// Task 1 :
console.log('Task 1 - Even Or Odd Test')
function evenOddTest(number) {
    number % 2 == 0 ? console.log(`${number} is an Even number`) : console.log(`${number} is an Odd number`)
}
evenOddTest(24)
evenOddTest(7)

// Task 2 :
console.log('Task 2 - Square of a Number')
function sqOfNum(num) {
    let square = num * num;
    return console.log(`Square of ${num} is ${square}`)
}
sqOfNum(5)

// Task 3 : 
console.log('Task 3 - Maximum Number')
function maxNum(num1, num2, num3) {
    if(num1 > num2 && num1 > num3) {
        return console.log(`${num1} is greater than ${num2} and ${num3}`)
    } else if(num2 > num1 && num2 > num3) {
        return console.log(`${num2} is greater than ${num1} and ${num3}`)
    } else {
        return console.log(`${num3} is greater than ${num2} and ${num1}`)
    }
}
maxNum(23,22,12)
maxNum(45,76,23)

// Task 4 :
console.log('Task 4 - Fibonacci Series')
function fibonacciSeries(num) {
    let fibSeries = [0, 1];
    while(fibSeries[fibSeries.length - 1] < num) {
        fibSeries.push(fibSeries[fibSeries.length - 1] + fibSeries[fibSeries.length - 2]);
    }
    return console.log(fibSeries)
}
fibonacciSeries(100)

// Task 5 : 
console.log('Task 5 : Concatenate Strings')
function concatStrings(str1, str2) {
    let result = str1 + ' ' + str2
    return console.log(result)
}
concatStrings('Jay','Shree Ram')

// Task 6 :
console.log('Task 6 : Sum Numbers using Arrow function')
const sumNumbers = (num1, num2) => {
    const result = num1 + num2;
    return console.log(result)
}
sumNumbers(23,20)

// Task 7 :
console.log('Task 7 : Check Strings using Arrow function')
const checkStrings = (str, char) => {
    const result = str.includes(char)
    return console.log(result)
}
checkStrings('Har Har Mahadev', 'M')

// Task 8 :
console.log('Task 8 : Default Parameters')
const multiply = (a, b = 2) => {
    let product = a * b;
    return console.log(`${a} x ${b} is ${product}`)
}
multiply(5, 3)
multiply(5)

// Task 9 :
console.log('Task 9 : Greeting Messages')
const greetMsg = (name, age = 20) => {
    return console.log(`Hi ${age} year old ${name} ! Welcome to my YouTube channel`)
}
greetMsg('Ratikrishna', '23')
greetMsg('Yagnik')

// Task 10 :
console.log('Task 10 : Higher Order functon to repeat a function')
const repeatFunction = (fnc, time) => {
    for(i = 0; i < time; i++) {
        fnc(i)
    }
}
const printHello = (index) => {
    console.log(`Hello ${index + 1 }`)
}
repeatFunction(printHello, 5)

// Task 11 :
console.log('Task 11 : Higher order function')

const compose = (func1, func2) => x => func1(func2(x))

const double = x => x * 2
const addOne = x => x + 1

console.log(double(addOne(5)));
console.log(addOne(double(5)));