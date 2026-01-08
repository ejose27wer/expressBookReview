const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const booksFile = path.join(__dirname, '../data/books.json');

// Helper to read books JSON
function readBooks() {
  const data = fs.readFileSync(booksFile);
  return JSON.parse(data);
}

// Get all books
router.get('/', (req, res) => {
  const books = readBooks();
  res.json(books);
});

// Get book by ISBN
router.get('/isbn/:isbn', (req, res) => {
  const books = readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book || { message: "Book not found" });
});

// Get books by author
router.get('/author/:author', (req, res) => {
  const books = readBooks();
  const filtered = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  res.json(filtered);
});

// Get books by title
router.get('/title/:title', (req, res) => {
  const books = readBooks();
  const filtered = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  res.json(filtered);
});

// Get book reviews
router.get('/review/:isbn', (req, res) => {
  const books = readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book ? book.reviews : { message: "Book not found" });
});

// Add/update review
router.put('/review/:isbn', (req, res) => {
  const { username, review } = req.body;
  if (!username || !review) return res.status(400).json({ message: "Username and review required" });

  const books = readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Book not found" });

  book.reviews[username] = review;
  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));
  res.json({ message: "Review added/updated", reviews: book.reviews });
});

// Delete review
router.delete('/review/:isbn', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ message: "Username required" });

  const books = readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Book not found" });

  delete book.reviews[username];
  fs.writeFileSync(booksFile, JSON.stringify(books, null, 2));
  res.json({ message: "Review deleted", reviews: book.reviews });
});

module.exports = router;
