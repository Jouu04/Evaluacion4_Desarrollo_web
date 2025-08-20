// db.js — Inicializa SQLite y crea la tabla si no existe
import sqlite3 from 'sqlite3';     // Driver nativo para SQLite
import { open } from 'sqlite';     // Promisifica sqlite3 para usar async/await

// Abre (o crea) el archivo de base de datos y prepara el esquema
export async function initDB() {
  // Abre el archivo minilibrary.db en la carpeta /server
  const db = await open({ filename: './minilibrary.db', driver: sqlite3.Database });

  // Configuración básica + creación de tabla
  await db.exec(`
    PRAGMA journal_mode = WAL;              -- mejora concurrencia y resistencia
    CREATE TABLE IF NOT EXISTS books (      -- tabla principal del CRUD
      id INTEGER PRIMARY KEY AUTOINCREMENT, -- clave primaria
      title TEXT NOT NULL,                  -- título (obligatorio)
      author TEXT NOT NULL,                 -- autor (obligatorio)
      year INTEGER,                         -- año (opcional)
      createdAt TEXT DEFAULT (datetime('now')) -- timestamp
    );
  `);

  // Seed mínimo si está vacío (para que la app muestre algo al inicio)
  const row = await db.get('SELECT COUNT(*) AS c FROM books');
  if (row.c === 0) {
    await db.run('INSERT INTO books (title, author, year) VALUES (?,?,?)',
      ['Clean Code', 'Robert C. Martin', 2008]);
    await db.run('INSERT INTO books (title, author, year) VALUES (?,?,?)',
      ["You Don't Know JS", 'Kyle Simpson', 2015]);
  }

  return db;
}
