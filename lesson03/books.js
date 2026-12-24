const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const books = [
  { id: 1, title: "Война и мир", author: "Лев Николаевич Толстой", year: 1867 },
  { id: 2, title: "Капитанская дочка", author: "Александр Сергеевич Пушкин", year: 1836 },
  { id: 3, title: "Судьба человека", author: "Михаил Александрович Шолохов", year: 1956 },
  { id: 4, title: "Отцы и дети", author: "Иван Сергеевич Тургенев", year: 1862 }
];

let nextId = 5;

app.get('/api/books', (req, res) => {
  const authorQuery = req.query.author;

  if (authorQuery) {
    const result = [];
    for (let i = 0; i < books.length; i++) {
      
      if (books[i].author.toLowerCase().includes(authorQuery.toLowerCase())) {
        result.push(books[i]);
      }
    }
    return res.status(200).json(result);
  }

  res.status(200).json(books);
});

app.get('/api/books/stats', (req, res) => {

  if (books.length === 0) {
    return res.status(200).json({
      count: 0,
      oldestYear: null,
      newestYear: null
    });
  }

  const years = books.map((book) => book.year);

  res.status(200).json({
    count: books.length,
    oldestYear: Math.min(...years),
    newestYear: Math.max(...years)
  });
});

app.get('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  res.status(200).json(book);
});

app.post('/api/books', (req, res) => {
  const { title, author, year } = req.body || {};
  const currentYear = new Date().getFullYear();

  // проверим данные по очереди
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Поле title обязательно и должно быть текстом' });
  }
  if (typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({ error: 'Поле author обязательно и должно быть текстом' });
  }
  if (typeof year !== 'number' || Number.isNaN(year) || year > currentYear) {
    return res.status(400).json({ error: 'Поле year должно быть числом и не больше текущего года' });
  }

  const newBook = {
    id: nextId,
    title: title,
    author: author,
    year: year
  };

  nextId = nextId + 1;
  books.push(newBook);

  res.status(201).json(newBook);
});

app.put('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  const { title, author, year } = req.body || {};
  const currentYear = new Date().getFullYear();

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Поле title обязательно и должно быть текстом' });
  }
  if (typeof author !== 'string' || author.trim() === '') {
    return res.status(400).json({ error: 'Поле author обязательно и должно быть текстом' });
  }
  if (typeof year !== 'number' || Number.isNaN(year) || year > currentYear) {
    return res.status(400).json({ error: 'Поле year должно быть числом и не больше текущего года' });
  }

  book.title = title;
  book.author = author;
  book.year = year;

  res.status(200).json(book);
});

app.delete('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  books.splice(index, 1);

  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.listen(PORT, () => {
  console.log('Сервер запущен на http://localhost:' + PORT);
});
