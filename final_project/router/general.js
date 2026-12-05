
const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Register a new user
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({ username, password });
      return res.status(200).json({
        message: "Customer successfully registered. Now you can login"
      });
    }
    return res.status(404).json({ message: "User already exists!" });
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Get all books
public_users.get('/', (req, res) => {
  res.send(JSON.stringify(books, null, 4));
});

// Get book by ISBN
public_users.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.send(JSON.stringify(books[isbn], null, 4));
  }
  return res.status(404).json({ message: "Book not found" });
});

// Get books by author
public_users.get('/author/:author', (req, res) => {
  const author = req.params.author;
  const result = Object.values(books).filter(
    book => book.author === author
  );
  if (result.length) {
    return res.send(JSON.stringify(result, null, 4));
  }
  return res.status(404).json({ message: "No books found for this author" });
});

// Get books by title
public_users.get('/title/:title', (req, res) => {
  const title = req.params.title;
  const result = Object.values(books).filter(
    book => book.title === title
  );
  if (result.length) {
    return res.send(JSON.stringify(result, null, 4));
  }
  return res.status(404).json({ message: "No books found with this title" });
});

// Get book reviews
public_users.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.send(JSON.stringify(books[isbn].reviews, null, 4));
  }
  return res.status(404).json({ message: "Book not found" });
});

// Axios with async/await
async function fetchAllBooks(url) {
  const response = await axios.get(url);
  return response.data;
}

async function fetchBookByISBN(url, isbn) {
  const response = await axios.get(`${url}/isbn/${isbn}`);
  return response.data;
}

async function fetchBooksByAuthor(url, author) {
  const response = await axios.get(
    `${url}/author/${encodeURIComponent(author)}`
  );
  return response.data;
}

async function fetchBooksByTitle(url, title) {
  const response = await axios.get(
    `${url}/title/${encodeURIComponent(title)}`
  );
  return response.data;
}

module.exports.general = public_users;
module.exports.fetchAllBooks = fetchAllBooks;
module.exports.fetchBookByISBN = fetchBookByISBN;
module.exports.fetchBooksByAuthor = fetchBooksByAuthor;
module.exports.fetchBooksByTitle = fetchBooksByTitle;
