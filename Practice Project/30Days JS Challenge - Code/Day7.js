// Task 1:
let book = {
    title: 'Bhagvad Gita',
    author: 'Vishnu',
    year: '400BCE',
    method: () => {
        return book.title + ' ' + book.author
    },
    method2: (newYear) => {
        book.year = newYear;
        return book
    },
    method3: function() {
        return `${book.title} was told by ${book.author}`
    },
    method4: () => {
        return `This book was written in ${book.year}` // Console Something
        // return `This book was written in ${this.year}` // Undefined
    }
}
console.log(book)

// Task 2: 
console.log(book.title)

// Task 3:
console.log(book.method())

// Task 4:
book.method2('200BCE')
console.log(book)

// Task 5:
let library = {
    name: 'Bhagwan Vishnu',
    books: {
        title: 'Bhagvad Gita',
        year: '200BCE'
    }
}
console.log(library)

// Task 6:
console.log(library.name)
console.log(library.books.title)

// Task 7:
console.log(book.method3())
console.log(book.method4())

// Task 8:
for (let prop in book) {
    if (book.hasOwnProperty(prop)) {
        if(typeof book[prop] !== 'function') {
            console.log(`${prop} : ${book[prop]}`)
        } else {
            console.log(`${prop} : [Function]`)
        }
    }
}

// Task 9:
console.log("Keys of the book object:");
console.log(Object.keys(book))
console.log('Values of the book object:');
console.log(Object.values(book))
console.log('Key and Values Separately:')

Object.keys(book).forEach(key => {
    if(typeof book[key] !== 'function') {
        console.log(`${key} : ${book[key]}`)
    } else {
        console.log(`${key} : [Function]`)
    }
})