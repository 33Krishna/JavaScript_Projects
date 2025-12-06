// Task 1:
let name = "papuni";
let age = "23";
console.log(`Name: ${name} & age: ${age}`);

// Task 2:
const nama = "Alice";
const bayasa = 30;
const bio = `Name: ${nama}
Age: ${bayasa}
Greeting: ${nama} says "Hello!"
Year of birth: ${new Date().getFullYear() - bayasa}`;
console.log(bio);

// Task 3:
const numbers = [10, 20, 30, 40, 50];
const [first, second, ...rest] = numbers;
console.log("First element:", first);
console.log("Second element:", second);
console.log("Rest of the elements:", rest);

// Task 4:
let book = {
  title: "The Catcher in the Rye",
  author: "J.D. Salinger",
  year: 1951,
};
const { title, author } = book;
console.log("The title of the book is " + title);
console.log("The author of the book is " + author);

// Task 5 :
let originalArr = [1, 2, 3, 4, 5];
let newArr = [0, ...originalArr, 6, 7];
console.log(`Original Arrays: ${originalArr}`);
console.log(`New Arrays: ${newArr}`);

// Task 6 :
const sumAll = (...numbers) => {
    const result = numbers.reduce((acc, curr) => acc + curr, 0);
    return result;
}
console.log('Sum of 2,3 & 4 is:', sumAll(2,3,4))

// Task 7 :
const defParams = (num1, num2 = 1) => {
    return num1 * num2
}
console.log(`Product of 9 and 8 is (With Params):`, defParams(9, 8))
console.log(`Product of 4 and 1 is (Without Params):`, defParams(4))

// Task 8 :
const currentYear = new Date().getFullYear();
const person = {
    firstName: 'Rati Krishna',
    lastName: 'Moharana',
    birthYear: 2000,

    // Method using Shorthand syntax(Features of Object Literals)
    getFullName() {
        return `${this.firstName} ${this.lastName}`
    },

    // Computed Property name dynamically(Features of Object Literals)
    [`age_${currentYear}`]: currentYear - 2000,

    // Method Using Arrow Functions(Features of Object Literals)
    getAge: () => currentYear - person.birthYear,

    // Shorthand Property Value
    isAdult: true
};
console.log(person)
console.log("Full name:", person.getFullName());
console.log("Age:", person.getAge());
console.log("Is adult:", person.isAdult);
console.log(`Age in ${currentYear}:`, person[`age_${currentYear}`]);