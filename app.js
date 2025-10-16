const express = require('express');
const app = express();
app.use(express.json());

// Serve static HTML from "public" folder
app.use(express.static('public'));

const PORT = 3000;

// Sample data
let books = [
  { id: 1, title: 'Book 1', author: 'Author A' },
  { id: 2, title: 'Book 2', author: 'Author B' },
  { id: 3, title: 'Book 3', author: 'Author C' }
];

let users = [
  { id: 1, name: 'Alice', borrowedBooks: [1] },
  { id: 2, name: 'Bob', borrowedBooks: [] }
];

// =====================
// Part A: Routing Basics
// =====================

// View all books
app.get('/books', (req, res) => {
  res.json(books);
});

// View all users (manage subscriptions)
app.get('/users', (req, res) => {
  res.json(users);
});

// Borrow a book
app.post('/borrow', (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id === userId);
  const book = books.find(b => b.id === bookId);

  if (!user) return res.status(404).json({ message: 'User not found' });
  if (!book) return res.status(404).json({ message: 'Book not found' });

  if (!user.borrowedBooks.includes(bookId)) {
    user.borrowedBooks.push(bookId);
    res.json({ message: 'Book borrowed successfully', user });
  } else {
    res.json({ message: 'Book already borrowed' });
  }
});

// Return a book
app.post('/return', (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id === userId);
  const book = books.find(b => b.id === bookId);

  if (!user) return res.status(404).json({ message: 'User not found' });
  if (!book) return res.status(404).json({ message: 'Book not found' });

  user.borrowedBooks = user.borrowedBooks.filter(id => id !== bookId);
  res.json({ message: 'Book returned successfully', user });
});

// =====================
// Part B: Path Parameters
// =====================

// Fetch details of a specific book
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// Retrieve a specific user's borrowing history
app.get('/users/:id/history', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const borrowedBooks = books.filter(b => user.borrowedBooks.includes(b.id));
  res.json({ user: user.name, borrowedBooks });
});

// =====================
// Start the Server
// =====================
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
