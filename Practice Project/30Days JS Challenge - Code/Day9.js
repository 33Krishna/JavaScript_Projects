// Task 1 :
const idHeading = document.getElementById('day9-heading')
// idHeading.textContent = 'This is the heading of Day 9'

// Task 2 :
const classHeading = document.querySelector('.day9-head')
classHeading.style.backgroundColor = 'blue'

// Task 3 :
const h4 = document.createElement('h4')
h4.textContent = 'Day 10: Event Handling'
document.body.appendChild(h4)

// Task 4 :
// const ul = document.querySelectorAll('ul')
// const li = document.createElement('li')
// li.textContent = 'List 3'
// ul[0].appendChild(li)

// Task 5 : 
const remove = document.querySelector('#remove')
remove.parentNode.removeChild(remove)

// Task 6 :
const parentElement = document.querySelector('.parent-div')
parentElement.removeChild(parentElement.lastElementChild)

// Task 7 :
const imgElem = document.querySelector('img')
imgElem.setAttribute('src', '/1200x1200bb.jpg')

// Task 8 :
// const element = document.querySelector('#elementId');
// element.classList.add('newClass');
// element.classList.remove('newClass');

// Task 9 :
const obj = document.querySelector('.obj')
const btn = document.querySelector('button');
btn.addEventListener('click', () => {
    obj.textContent = 'This text has been changed'
})

// Task 10: 
// const element = document.querySelector('#elementId');
// element.addEventListener('mouseover', () => {
//     element.style.borderColor = 'red';
// });