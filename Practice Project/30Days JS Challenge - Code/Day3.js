// Task 1 :
function checkNum(num) {
    if(num > 0) {
        console.log(`${num} is Positive`)
    } else if(num < 0) {
        console.log(`${num} is Negative`)
    } else {
        console.log(`${num} is Zero`)
    }
}
checkNum(56)
checkNum(-90)
checkNum(0)

// Task 2 : 
function checkVoter(age) {
    if(age >= 18) {
        console.log(`People Can give vote cause age is ${age}`)
    } else {
        console.log(`People can't give vote cause age is ${age}`)
    }
}
checkVoter(18)
checkVoter(23)
checkVoter(16)

// Task 3 :
function largestNum(num1, num2, num3) {
    if(num1 > num2 && num1 > num3) {
        console.log(`${num1} is larger than ${num2} & ${num3}`)
    } else if (num1 < num2 && num2 > num3) {
        console.log(`${num2} is largest among ${num1} & ${num3}`)
    } else if(num3 > num1 && num3 > num2) {
        console.log(`${num3} is largest among ${num1} & ${num2}`)
    } else {
        console.log('All numbers are equal')
    }
}
largestNum(12,34,56)
largestNum(89,13,5)

// Task 4 :
function getDayName(dayNum) {
    let dayName;
    switch (dayNum) {
        case 1:
            dayName = 'Sunday'
            break;
        case 2:
            dayName = 'Monday'
            break;
        case 3:
            dayName = 'Tuesday'
            break;
        case 4:
            dayName = 'Wednesday'
            break;
        case 5:
            dayName = 'Thursday'
            break;
        case 6:
            dayName = 'Friday'
            break;
        case 7:
            dayName = 'Saturday'
            break;
        default:
            dayName = 'Invalid Day Number'
    }
console.log(`${dayNum} is the ${dayName}`)
}
getDayName(3)
getDayName(1)
getDayName(9)

// Task 5 :
function assignGrade(score) {
    let grade;
    switch (true) {
        case score >= 90 && score <= 100:
            grade = 'A'
            break;
        case score >= 80 && score <= 89.9:
            grade = 'B'
            break;
        case score >= 70 && score <= 79.9:
            grade = 'C'
            break;
        case score >= 60 && score <= 70.9:
            grade = 'D'
            break;
        case score >= 50 && score <= 60.9:
            grade = 'E'
            break;
        case score >= 40 && score <= 50.9:
            grade = 'F'
            break;
        case score >= 30 && score <= 40.9:
            grade = 'G'
            break;
        default:
            grade = 'Fail'
    }
console.log(`Score: ${score}, Grade: ${grade}`)
}
assignGrade(94)
assignGrade(70)
assignGrade(29)

// Task 6 : 
function evenOddTest(number) {
    number % 2 == 0 ? console.log(`${number} is an Even number`) : console.log(`${number} is an Odd number`)
}
evenOddTest(24)
evenOddTest(7)

// Task 7 :
function isLeapYear(year) {
    // A year is a leap year if it is:
    // 1. Divisible by 4 AND
    // 2. Not divisible by 100 OR divisible by 400
    // if (year % 4 == 0) {
    //     if (year % 100 == 0) {
    //         if (year % 400 == 0) {
    //             console.log(`${year} is a Leap Year`)
    //         } else {
    //             console.log(`${year} is not a Leap Year`)
    //         }
    //     } else {
    //         console.log(`${year} is a Leap Year`)
    //     }
    // } else {
    //     console.log(`${year} is not a Leap Year`)
    // }
    if((year % 4 == 0 && year % 100 !== 0) || year % 400 == 0) {
        console.log(`${year} is a Leap Year`)
    } else {
        console.log(`${year} is not a Leap Year according to the above required conditions`)
    }
}
isLeapYear(2000)
isLeapYear(2024)
isLeapYear(1900)