// Task 1:
const btn = document.querySelector('button');
const h4 = document.querySelector('.obj');
btn.addEventListener('click', () => {
    h4.textContent = 'Day 7: This text is changed';
})

// Task 2: 
// Approach 1--------------------------------
// const image = document.querySelector('img')
// var isImageVisible = true;

// // Ensure initial state is set correctly based on CSS visibility
// if (window.getComputedStyle(image).visibility === 'hidden') {
//     isImageVisible = false;
// }

// image.addEventListener('dblclick', () => {
//     // image.style.visibility = (image.style.visibility === 'hidden') ? 'visible' : 'hidden';
//     if(isImageVisible) {
//         image.style.visibility = 'hidden';
//         isImageVisible = false;
//     } else {
//         image.style.visibility = 'visible';
//         isImageVisible = true;
//     }
// })

// Approach 2--------------------------------
// const image = document.querySelector('img');

// if (window.getComputedStyle(image).visibility === 'hidden') {
//     image.style.visibility = 'hidden';
// } else {
//     image.style.visibility = 'visible';
// }

// image.addEventListener('dblclick', () => {
//     if (image.style.visibility === 'hidden') {
//         image.style.visibility = 'visible';
//     } else {
//         image.style.visibility = 'hidden';
//     }
// });

// Task 3:
const headinghover = document.querySelector('#remove');
headinghover.addEventListener('mouseover', () => {
    headinghover.style.backgroundColor = 'blue'
})

// Task 4 :
headinghover.addEventListener('mouseout', () => {
    headinghover.style.backgroundColor = 'black'
})

// Task 5:
const text = document.querySelector('#text')
text.addEventListener('keydown', (e) => {
    console.log(e.key)
});

// Task 6:
const para = document.querySelector('p');

text.addEventListener('keyup', () => {
    para.textContent = text.value
});

// Task 7:
const form = document.querySelector('#formId');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    formData.forEach((value, key) => {
        console.log(`${key}: ${value}`);
    });
});
// document.addEventListener('DOMContentLoaded', () => {
//     const form = document.querySelector('#formId');

//     form.addEventListener('submit', (event) => {
//         event.preventDefault(); // Prevent the default form submission

//         const formData = new FormData(form); // Create a new FormData object
//         const formDataObj = {}; // Object to store form data

//         formData.forEach((value, key) => {
//             formDataObj[key] = value; // Populate the object with form data
//         });

//         console.log('Email of person:', formDataObj['email']); // Log the form data object to the console
//         console.log('Name of person:', formDataObj['name']); // Log the form data object to
//     });
// });

// Task 8 :

const select = document.querySelector('#selectId');
const selectpara = document.querySelector('#selected-para');
select.addEventListener('change', () => {
    selectpara.textContent = `Here Selected Value : ${select.value}`
});

// Task 9 :
const ul = document.querySelector('#ul-id');
// ul.addEventListener('click', (event) => {
//     if(event.target.tagName === 'LI') {
//         console.log(`List Item Clicked: ${event.target.textContent}`);
//     }
// })

// Task 10 :
const addItemButton = document.querySelector('#addItemButton');
let itemCount = 5

ul.addEventListener('click', (event) => {
    if(event.target.matches('li')) {
        console.log(`List Item clicked: ${event.target.textContent}`)
    }
});

addItemButton.addEventListener('click', () => {
    itemCount++;
    const newItem = document.createElement('li')
    // newItem.classList.add('child')
    newItem.textContent = `List ${itemCount}`
    ul.appendChild(newItem)
});