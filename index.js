const express = require("express");
const app = express();

app.use(express.json());
let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear" },
  { id: 2, title: "Deep Work", author: "Cal Newport" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin" },
  { id: 4, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  { id: 5, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
];

// // GET route
app.get("/", (req, res) => {
  res.json(books);
});

/// GET SINGLE BOOK BY ID
app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const book = books.find(book => book.id === id);

  if (!book) {
    return res.status(404).json({
      message: 'Book not found'
    });
  }

  res.json(book);
});


// ADD NEW BOOK
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: 'Title and author are required'
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json({
    message: 'Book added successfully',
    book: newBook
  });
});


// DELETE BOOK
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const bookIndex = books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      message: 'Book not found'
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  res.json({
    message: 'Book deleted successfully',
    book: deletedBook[0]
  });
});





app.listen(5000, () => {
  console.log(`Server is running at http://localhost:5000`);
});
