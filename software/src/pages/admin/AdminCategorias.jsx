import { useState } from "react";

const initialCategorias = [
  { id: 1, nombre: "Presidente", eleccion: "Consejo Estudiantil 2026", candidatos: 3 },
  { id: 2, nombre: "Vicepresidente", eleccion: "Consejo Estudiantil 2026", candidatos: 2 },
  { id: 3, nombre: "Deportes", eleccion: "Representantes de carrera", candidatos: 4 },
];

const eleccionesDisponibles = [
  "Consejo Estudiantil 2026",
  "Representantes de carrera",
  "Elecciones Rectorado",
];

const emptyForm = { nombre: "", eleccion: "" };

const inputStyle = {
  width: "100%",
  background: "#0E0E0E",
  border: "0.5px solid #2A2A2A",
  borderRadius: 8,
  padding: "9px 12px",
  color: "#fff",
  fontSize: 12,
  fontFamily: "'Space Grotesk', sans-serif",
  outline: "none",
  boxSizing: "border-box",
};

const labelStyle = {
  fontSize: 10,
  color: "#555",
  textTransform: "uppercase",
  letterSpacing: "0.8px",
  marginBottom: 6,
  display: "block",
};

export default function AdminCategorias() {
  const [categorias, setCategorias] = useState(initialCategorias);
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [filtro, setFiltro] = useState("Todas");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleNueva = () => {
    setEditando(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const handleEditar = (cat) => {
    setEditando(cat.id);
    setForm({ nombre: cat.nombre, eleccion: cat.eleccion });
    setShowModal(true);
  };

  const handleGuardar = () => {
    if (!form.nombre || !form.eleccion) return;
    if (editando) {
      setCategorias(categorias.map((c) =>
        c.id === editando ? { ...c, ...form } : c
      ));
    } else {
      setCategorias([...categorias, {
        id: Date.now(),
        ...form,
        candidatos: 0,
      }]);
    }
    setShowModal(false);
  };

  const handleEliminar = (id) => {
    setCategorias(categorias.filter((c) => c.id !== id));
    setConfirmarEliminar(null);
  };

  const filtradas = filtro === "Todas"
    ? categorias
    : categorias.filter((c) => c.eleccion === filtro);

  // Agrupar por elección para mostrar
  const agrupadas = filtradas.reduce((acc, cat) => {
    if (!acc[cat.eleccion]) acc[cat.eleccion] = [];
    acc[cat.eleccion].push(cat);
    return acc;
  }, {});

  return (
    <div style={{
      padding: "22px 24px",
      fontFamily: "'Space Grotesk', sans-serif",
      color: "#fff",
      minHeight: "100vh",
    }}>

      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 26, color: "#fff", margin: 0, letterSpacing: "-0.5px",
          }}>
            Gestión de{" "}
            <em style={{ color: "#E8FF47", fontStyle: "italic" }}>Categorías</em>
          </h1>
          <p style={{ fontSize: 12, color: "#444", margin: "5px 0 0" }}>
            {categorias.length} categorías creadas en total
          </p>
        </div>
        <button
          onClick={handleNueva}
          style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "8px 16px",
            background: "#E8FF47", color: "#0A0A0A",
            border: "none", borderRadius: 8,
            fontSize: 12, fontWeight: 700,
            fontFamily: "'Space Grotesk', sans-serif",
            cursor: "pointer",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Nueva categoría
        </button>
      </div>

      {/* FILTRO POR ELECCIÓN */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["Todas", ...eleccionesDisponibles].map((e) => (
          <button
            key={e}
            onClick={() => setFiltro(e)}
            style={{
              padding: "5px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
              background: filtro === e ? "#E8FF4715" : "#111",
              color: filtro === e ? "#E8FF47" : "#444",
              border: filtro === e ? "0.5px solid #E8FF4730" : "0.5px solid #1E1E1E",
              transition: "all 0.15s",
            }}
          >
            {e}
          </button>
        ))}
      </div>

      {/* CATEGORÍAS AGRUPADAS */}
      {Object.keys(agrupadas).length === 0 && (
        <div style={{
          background: "#111", border: "0.5px solid #1E1E1E",
          borderRadius: 10, padding: 40,
          textAlign: "center", color: "#333", fontSize: 13,
        }}>
          No hay categorías creadas aún
        </div>
      )}

      {Object.entries(agrupadas).map(([eleccion, cats]) => (
        <div key={eleccion} style={{ marginBottom: 16 }}>

          {/* Título elección */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            marginBottom: 8,
          }}>
            <span style={{ fontSize: 10, color: "#444", textTransform: "uppercase", letterSpacing: "0.8px" }}>
              {eleccion}
            </span>
            <div style={{ flex: 1, height: "0.5px", background: "#1A1A1A" }} />
            <span style={{
              fontSize: 9, color: "#333",
              background: "#181818", border: "0.5px solid #222",
              padding: "2px 8px", borderRadius: 20,
            }}>
              {cats.length} categorías
            </span>
          </div>

          {/* Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 10,
          }}>
            {cats.map((cat) => (
              <div
                key={cat.id}
                style={{
                  background: "#111", border: "0.5px solid #1E1E1E",
                  borderRadius: 10, padding: 16,
                  transition: "border-color 0.15s",
                  position: "relative",
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = "#E8FF4720"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = "#1E1E1E"}
              >
                {/* Icono */}
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: "#181818", border: "0.5px solid #222",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 12, color: "#E8FF47",
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 6h16M4 10h16M4 14h8"/>
                  </svg>
                </div>

                <p style={{ fontSize: 13, fontWeight: 600, color: "#ccc", margin: "0 0 4px" }}>
                  {cat.nombre}
                </p>
                <p style={{ fontSize: 10, color: "#444", margin: "0 0 14px" }}>
                  {cat.candidatos} candidatos asignados
                </p>

                {/* Acciones */}
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    onClick={() => handleEditar(cat)}
                    style={{
                      flex: 1, padding: "6px 0", borderRadius: 6,
                      background: "#181818", border: "0.5px solid #2A2A2A",
                      color: "#555", fontSize: 11, cursor: "pointer",
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#E8FF4730"; e.currentTarget.style.color = "#E8FF47"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#555"; }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => setConfirmarEliminar(cat)}
                    style={{
                      flex: 1, padding: "6px 0", borderRadius: 6,
                      background: "#181818", border: "0.5px solid #2A2A2A",
                      color: "#555", fontSize: 11, cursor: "pointer",
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#ff444430"; e.currentTarget.style.color = "#ff6666"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#555"; }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* MODAL CREAR / EDITAR */}
      {showModal && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "rgba(0,0,0,0.7)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: "#111", border: "0.5px solid #2A2A2A",
              borderRadius: 14, padding: 24, width: 380,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 20, color: "#fff", margin: "0 0 18px",
            }}>
              {editando ? "Editar categoría" : "Nueva categoría"}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={labelStyle}>Nombre de la categoría</label>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ej: Presidente, Vicepresidente..."
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Elección a la que pertenece</label>
                <select
                  name="eleccion"
                  value={form.eleccion}
                  onChange={handleChange}
                  style={{ ...inputStyle, cursor: "pointer" }}
                >
                  <option value="" style={{ background: "#111" }}>Selecciona una elección</option>
                  {eleccionesDisponibles.map((e) => (
                    <option key={e} value={e} style={{ background: "#111" }}>{e}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "transparent", border: "0.5px solid #2A2A2A",
                color: "#555", fontSize: 12, cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                Cancelar
              </button>
              <button onClick={handleGuardar} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "#E8FF47", border: "none",
                color: "#0A0A0A", fontSize: 12, fontWeight: 700,
                cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {editando ? "Guardar cambios" : "Crear categoría"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CONFIRMAR ELIMINAR */}
      {confirmarEliminar && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "rgba(0,0,0,0.7)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          onClick={() => setConfirmarEliminar(null)}
        >
          <div
            style={{
              background: "#111", border: "0.5px solid #2A2A2A",
              borderRadius: 14, padding: 24, width: 360,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: "#ff444412", border: "0.5px solid #ff444430",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6666" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
              </svg>
            </div>
            <h2 style={{ fontSize: 15, color: "#fff", margin: "0 0 6px", fontWeight: 600 }}>
              ¿Eliminar categoría?
            </h2>
            <p style={{ fontSize: 12, color: "#555", margin: "0 0 20px", lineHeight: 1.5 }}>
              Se eliminará <strong style={{ color: "#ccc" }}>{confirmarEliminar.nombre}</strong> y
              todos sus candidatos asociados permanentemente.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setConfirmarEliminar(null)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "transparent", border: "0.5px solid #2A2A2A",
                color: "#555", fontSize: 12, cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                Cancelar
              </button>
              <button onClick={() => handleEliminar(confirmarEliminar.id)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "#ff444420", border: "0.5px solid #ff444440",
                color: "#ff6666", fontSize: 12, fontWeight: 600,
                cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
              }}>
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}