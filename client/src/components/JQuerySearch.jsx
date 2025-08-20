// JQuerySearch.jsx — Filtro REAL de la tabla del CRUD usando jQuery
// Selecciona la tabla #book-table y oculta/muestra filas <tr> según el texto buscado.
import React, { useEffect, useRef } from 'react';
import $ from 'jquery';

export default function JQuerySearch() {
  // Ref al input para que jQuery pueda leer su valor
  const inputRef = useRef(null);

  useEffect(() => {
    const $input = $(inputRef.current);

    // Handler: filtra todas las filas de la tabla real (tbody > tr)
    const onInput = () => {
      const term = $input.val().toLowerCase();
      // Seleccionamos filas reales del listado CRUD
      $('#book-table tbody tr').each(function () {
        // Tomamos todo el texto de la fila (ID, Título, Autor, Año)
        const text = $(this).text().toLowerCase();
        const visible = text.includes(term);
        $(this).toggle(visible); // mostrar/ocultar fila
      });
    };

    // Escuchar el evento 'input' (se dispara al teclear)
    $input.on('input', onInput);

    // Limpieza: quitar listener cuando el componente se desmonta
    return () => $input.off('input', onInput);
  }, []);

  return (
    <div className="mb-3">
      <input
        ref={inputRef}
        className="form-control"
        placeholder="Buscar en el listado (título, autor, año, id)…"
      />
      <small className="text-muted">
        (Filtro jQuery aplicado sobre la tabla del CRUD)
      </small>
    </div>
  );
}
