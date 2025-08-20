// App.jsx — Contenedor principal de la SPA (CRUD + demo jQuery)
// App.jsx — CRUD + filtro jQuery sobre la tabla real
import React, { useEffect, useState } from 'react';
import BookForm from './components/BookForm.jsx';
import BookList from './components/BookList.jsx';
import JQuerySearch from './components/JQuerySearch.jsx'; // 👈 nuevo

const API = 'http://localhost:3000/api/books';

export default function App() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await fetch(API);
    setBooks(await res.json());
  }
  useEffect(() => { load(); }, []);

  async function createOrUpdate(payload) {
    if (editing) {
      await fetch(`${API}/${editing.id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      });
      setEditing(null);
    } else {
      await fetch(API, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      });
    }
    load();
  }

  async function removeById(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <div className="container py-4">
      <h1 className="mb-3">MiniLibrary (React)</h1>

      <div className="row g-3">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                {editing ? 'Editar libro' : 'Nuevo libro'}
              </h5>
              <BookForm
                key={editing?.id || 'new'}
                initial={editing}
                onSubmit={createOrUpdate}
                onCancel={() => setEditing(null)}
              />
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="card-title m-0">Listado</h5>
                <button className="btn btn-outline-secondary btn-sm" onClick={load}>
                  Refrescar
                </button>
              </div>

              {/* 👇 Buscador jQuery que filtra la tabla real */}
              <JQuerySearch />

              <BookList
                data={books}
                onEdit={setEditing}
                onDelete={removeById}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
