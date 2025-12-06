// Task 1 :
var a = 10;
var b = 13;
var c = a + b;
console.log(c)

// Task 2 :
var d = 10;
var e = 13;
var f = e - d;
console.log(f)

// Task 3 :
var g = 10;
var h = 13;
var i = h * g;
console.log(i)

// Task 4 :
var j = 130;
var k = 10;
var l = j / k;
console.log(l)

// Task 5 :
var m = 133;
var n = 13;
var o = m % n;
console.log(o)

// Task 6 :
let sum = 15;
sum += 5;
console.log(sum)

// Task 7 :
let subtract = 15;
subtract -= 5;
console.log(subtract)

//Task 8 :
let num1 = 10;
let num2 = 23;
if(num1 > num2) {
    console.log(`${num1} is greater than ${num2}`)
} else if (num1 < num2) {
    console.log(`${num2} is greater than ${num1}`)
} else {
    console.log('Both are Equal')
}

// Task 9 :
function compareNumbers(num1, num2) {
    if(num1 == num2) {
        console.log(`Using ==: ${num1} is equal to ${num2}`)
    } else {
        console.log(`Using ==: ${num1} is not equal to ${num2}`)
    }

    if (num1 === num2) {
        console.log(`Using ===: ${num1} is striclty equal to ${num2}`)
    } else {
        console.log(`Using ===: ${num1} is striclty not equal to ${num2}`)
    }
}  
compareNumbers(5, 5)
compareNumbers('5', 5)
compareNumbers(5, 0)
compareNumbers(0, false)

// Task 10 :
function checkAnd(age, hasLicense) {
    if(age >= 18 && hasLicense) { 
        console.log('He is a license Driver')
    } else {
        console.log('He is not a license Driver')
    }
}
checkAnd(23, false)
checkAnd(26, true)
checkAnd(16, false)
checkAnd(16, true)

//Task 11 :
function checkOr(age, hasLicense) {
    if(age >= 18 || hasLicense) {
        console.log('Can Drive')
    } else {
        console.log("Can't Drive")
    }
  }
  checkOr(20, true); 
  checkOr(17, true); 
  checkOr(19, false);
  checkOr(16, false);

  //Task 12 :
  function checkNegation(age) {
    if(age != 18) {
        console.log('He/She is not 18')
    } else {
        console.log(`He/She is ${age}`)
    }
  }
  checkNegation(18); 
  checkNegation(20);
  console.log(!true);

// Task 13 :
function checkNum(num) {
    const result = num > 0 ? 'Positive' : num < 0 ? 'Negative' : 'Zero'
    console.log(result)
}
checkNum(23)
checkNum('23')
checkNum(false)
checkNum(true)
checkNum(-20)
checkNum(0)
checkNum(10.5)
checkNum(-7.1)