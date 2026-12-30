// BACKEND: a small Node.js server using Express.
// It serves the webpage and saves table reservations in a SQLite database.

const express = require('express');
const { DatabaseSync } = require('node:sqlite'); // database built into Node.js

const app = express();
const PORT = process.env.PORT || 3000;

// DATABASE: creates the file cafe.db and a "reservations" table (like an Excel sheet)
const db = new DatabaseSync('cafe.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    guests INTEGER NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(express.json());
app.use(express.static('public')); // serves index.html, style.css, script.js

// Save a new reservation
app.post('/api/reserve', (req, res) => {
  const { name, phone, guests, date, time } = req.body;
  if (!name || !phone || !guests || !date || !time) {
    return res.status(400).json({ message: 'Please fill in every field.' });
  }
  db.prepare(
    'INSERT INTO reservations (name, phone, guests, date, time) VALUES (?, ?, ?, ?, ?)'
  ).run(name.trim(), phone.trim(), Number(guests), date, time);
  res.json({ message: `Thank you, ${name.trim()}! Your table is booked.` });
});

// Show all saved reservations (useful for your mentor to check the database)
app.get('/api/reservations', (req, res) => {
  res.json(db.prepare('SELECT * FROM reservations ORDER BY id DESC').all());
});

app.listen(PORT, () => console.log(`Cafe site running at http://localhost:${PORT}`));
