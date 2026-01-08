const express = require('express');
const bodyParser = require('body-parser');

const booksRoutes = require('./routes/books');
const authRoutes = require('./routes/auth');

const app = express();
app.use(bodyParser.json());

app.use('/books', booksRoutes);
app.use('/', authRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
