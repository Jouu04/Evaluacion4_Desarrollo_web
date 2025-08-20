// BookList.jsx — Tabla de libros con acciones Editar/Eliminar
// BookList.jsx — Tabla de libros con acciones Editar/Eliminar
import React from 'react';

export default function BookList({ data, onEdit, onDelete }) {
  if (!data.length) return <div className="text-muted">Sin registros.</div>;

  return (
    // 👇 ID para que jQuery pueda seleccionar esta tabla y filtrar sus filas
    <table id="book-table" className="table table-hover align-middle">
      <thead>
        <tr>
          <th style={{width: 60}}>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th style={{width: 90}}>Año</th>
          <th style={{width: 190}} className="text-end">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {data.map(b => (
          // Cada fila representa un libro real del backend
          <tr key={b.id}>
            <td>{b.id}</td>
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.year ?? '—'}</td>
            <td className="text-end">
              <button
                className="btn btn-sm btn-outline-primary me-2"
                onClick={() => onEdit(b)}
              >
                Editar
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(b.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
