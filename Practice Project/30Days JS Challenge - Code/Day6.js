// Task 1 : 
console.log([1,2,3,4,5])

// Task 2 :
let arr = [9,8,7,6,5]
let last = arr[arr.length - 1]
let first = arr[0]
console.log(`first Element: ${first} and Last Element: ${last}`)

// Task 3 :
let arr1 = [1, 2, 3, 4]
console.log(`Old Array: ${arr1}`)
arr1.push(5)
let arr2 = arr1
console.log(`New Array After .push: ${arr2}`)

// Task 4 :
let arr3 = [1, 2, 3, 4]
arr3.pop()
let arr4 = arr3
console.log(arr4)

// Task 5 :
let arr5 = [1, 2, 3, 4]
arr5.shift()
let arr6 = arr5
console.log(arr6)

// Task 6 :
let arr7 = [1, 2, 3, 4]
arr7.unshift(0)
let arr8 = arr7
console.log(arr8)

// Task 7 :
let oneArr = [1, 2, 3, 4, 5]
const doubleArr = oneArr.map((arr, index) => {
    return arr * 2
})
console.log(doubleArr)

// Task 8 :
let secArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const evenArr = secArr.filter((arr, index) => {
    return arr % 2 === 0
})
console.log(evenArr)

// Task 9 :
let thrdArr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let sumArr = thrdArr.reduce((acc, curr) => {
    return acc + curr
}, 0)
console.log(sumArr)

// Task 10 :
const fruits = ["apple", "banana", "cherry", "date", "elderberry"];
console.log('Task 10 : Using For Loop')
for(i = 0; i < fruits.length; i++) {
    console.log(fruits[i])
}

// Task 11 :
console.log('Task 11 : Using For-Each Loop')
fruits.forEach((fruit, i) => {
    console.log(fruit)
})

// Task 12 :

let Matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
console.log(Matrix)
Matrix.forEach((mat, i) => {
    console.log(mat)
})

// Task 13 :
console.log(Matrix[0][1])
console.log(Matrix[1][2])
console.log(Matrix[2][0])