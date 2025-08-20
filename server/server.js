// server.js — API REST con Express + CORS + SQLite
import express from 'express';     // Framework HTTP
import cors from 'cors';           // Habilitar CORS (para permitir peticiones desde React)
import { initDB } from './db.js';  // Inicialización de BD

const app = express();
app.use(cors());                   // Permite peticiones desde http://localhost:5173
app.use(express.json());           // Body parser JSON

// Inicia la BD una sola vez; se usa como promesa (patrón orientado a eventos)
const dbReady = initDB();

// ------------------ Rutas CRUD ------------------

// GET /api/books -> listar (y buscar con ?q=texto)
app.get('/api/books', async (req, res) => {
  const db = await dbReady;
  const { q } = req.query;
  const rows = q
    ? await db.all(
        'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? ORDER BY id DESC',
        [`%${q}%`, `%${q}%`]
      )
    : await db.all('SELECT * FROM books ORDER BY id DESC');
  res.json(rows);
});

// GET /api/books/:id -> obtener por id
app.get('/api/books/:id', async (req, res) => {
  const db = await dbReady;
  const book = await db.get('SELECT * FROM books WHERE id = ?', req.params.id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
});

// POST /api/books -> crear un libro
app.post('/api/books', async (req, res) => {
  const db = await dbReady;
  const { title, author, year } = req.body;

  // Validación mínima
  if (!title || !author) return res.status(400).json({ error: 'title y author son obligatorios' });

  // Insertar y devolver el creado
  const result = await db.run(
    'INSERT INTO books (title, author, year) VALUES (?,?,?)',
    [title, author, year ?? null]
  );
  const created = await db.get('SELECT * FROM books WHERE id = ?', result.lastID);
  res.status(201).json(created);
});

// PUT /api/books/:id -> actualizar por id
app.put('/api/books/:id', async (req, res) => {
  const db = await dbReady;
  const { title, author, year } = req.body;
  const { changes } = await db.run(
    'UPDATE books SET title=?, author=?, year=? WHERE id=?',
    [title, author, year ?? null, req.params.id]
  );
  if (!changes) return res.status(404).json({ error: 'Not found' });
  const updated = await db.get('SELECT * FROM books WHERE id = ?', req.params.id);
  res.json(updated);
});

// DELETE /api/books/:id -> eliminar por id
app.delete('/api/books/:id', async (req, res) => {
  const db = await dbReady;
  const { changes } = await db.run('DELETE FROM books WHERE id = ?', req.params.id);
  if (!changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

// Levanta el servidor HTTP
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));
