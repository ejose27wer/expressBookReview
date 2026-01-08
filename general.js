const axios = require('axios');

async function getBooks() {
  try {
    const allBooks = await axios.get('http://localhost:3000/books');
    console.log("All Books:", allBooks.data);

    const isbnBook = await axios.get('http://localhost:3000/books/isbn/1234567890');
    console.log("Book by ISBN:", isbnBook.data);

    const authorBooks = await axios.get('http://localhost:3000/books/author/J.K.%20Rowling');
    console.log("Books by Author:", authorBooks.data);

    const titleBooks = await axios.get('http://localhost:3000/books/title/Harry%20Potter');
    console.log("Books by Title:", titleBooks.data);

  } catch (err) {
    console.error(err);
  }
}

getBooks();
