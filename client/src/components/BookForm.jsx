// BookForm.jsx — Formulario controlado para crear/editar libros
import React, { useState } from 'react';

export default function BookForm({ initial, onSubmit, onCancel }) {
  // Estados locales; si hay 'initial', precarga valores
  const [title, setTitle]   = useState(initial?.title  || '');
  const [author, setAuthor] = useState(initial?.author || '');
  const [year, setYear]     = useState(initial?.year   || '');

  // Maneja el submit: valida y envía datos al padre
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      alert('Título y autor son obligatorios');
      return;
    }
    onSubmit({
      title:  title.trim(),
      author: author.trim(),
      year:   year ? Number(year) : null
    });
  }

  return (
    <form onSubmit={handleSubmit} className="vstack gap-2">
      <input
        className="form-control"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        className="form-control"
        placeholder="Autor"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />
      <input
        className="form-control"
        type="number"
        placeholder="Año (opcional)"
        value={year}
        onChange={e => setYear(e.target.value)}
      />
      <div className="hstack gap-2">
        <button className="btn btn-primary" type="submit">Guardar</button>
        {initial && (
          <button className="btn btn-secondary" type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
