import { useState } from "react";

export default function App() {
  const [notas, setNotas] = useState([{ id: 1, texto: "Bienvenido al CRUD de React 🚀" }]);
  const [texto, setTexto] = useState("");
  const [editando, setEditando] = useState(null);

  const agregarNota = () => {
    if (!texto.trim()) return;
    const nuevaNota = { id: notas.length + 1, texto };
    setNotas([...notas, nuevaNota]);
    setTexto("");
  };

  const eliminarNota = (id) => {
    setNotas(notas.filter((nota) => nota.id !== id));
  };

  const iniciarEdicion = (nota) => {
    setEditando(nota.id);
    setTexto(nota.texto);
  };

  const guardarEdicion = () => {
    setNotas(notas.map((nota) =>
      nota.id === editando ? { ...nota, texto } : nota
    ));
    setEditando(null);
    setTexto("");
  };

  return (
    <div className="contenedor">
      <h1>CRUD con React + Vite</h1>

      <div className="formulario">
        <input
          type="text"
          value={texto}
          placeholder="Escribe una nota..."
          onChange={(e) => setTexto(e.target.value)}
        />
        {editando ? (
          <button onClick={guardarEdicion}>Guardar</button>
        ) : (
          <button onClick={agregarNota}>Agregar</button>
        )}
      </div>

      <ul>
        {notas.map((nota) => (
          <li key={nota.id}>
            <span>{nota.texto}</span>
            <div>
              <button onClick={() => iniciarEdicion(nota)}>Editar</button>
              <button onClick={() => eliminarNota(nota.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
