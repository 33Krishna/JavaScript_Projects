// Task 1 :
for (let i = 0; i <= 10; i++) {
  console.log(i);
}
// Task 2 :
function multiplicationTable(num) {
  for (let i = 1; i <= 10; i++) {
    let result = num * i;
    console.log(`5 x ${i} = ${result}`);
  }
}

multiplicationTable(5);

// Task 3 :
function sumNumer () {
  let sum = 0
  let num = 1

  while(num <= 10) {
    sum += num
    num++
  }
  console.log(`Sum of 1 to 10 is ${sum}`);
}
sumNumer();

// Task 4 :
function numberFrom10To1() {
  let number = 10
  while(number >= 1) {
    console.log(number)
    number--
  }
}
numberFrom10To1()

// Task 5 :
function printOneToFive(){
  let i = 1
  do{
    console.log(i)
    i++
  } while(i <= 5)
}
printOneToFive()

// Task 6 :
function findfactorial(number) {
  if(number < 1) {
    return console.log('Factorial of negative number is not exist')
  }
  let factorial = 1
  let i = 1

  do {
    factorial *= i
    i++
  } while (i <= number) {
    console.log(`Factorial of ${number} is ${factorial}`)
  }
}
findfactorial(6)

// Task 7 :
function printStarPattern(rows) {
  let pattern = ''
  for(let i = 0; i<=rows; i++) {
    for(let j = 0; j <= i; j++) {
      pattern += '*'
    }
    pattern += '\n'
  }
  console.log(pattern)
}
printStarPattern(5)

// Task 8 :
function printNumbersSkip(skipNum) {
  for(let i = 1; i <= 10; i++) {
    if(i === skipNum) {
      continue;
    }
    console.log(i)
  }
}
printNumbersSkip(5)

// Task 9 :
function printNumbersStop(skipNum) {
  for(let i = 1; i <= 10; i++) {
    if(i === skipNum) {
      break;
    }
    console.log(i)
  }
}
printNumbersStop(7)