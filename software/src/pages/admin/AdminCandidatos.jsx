import { useState } from "react";

const eleccionesDisponibles = ["Consejo Estudiantil 2026", "Representantes de carrera"];
const categoriasDisponibles = {
  "Consejo Estudiantil 2026": ["Presidente", "Vicepresidente", "Deportes"],
  "Representantes de carrera": ["Representante Titular", "Representante Suplente"],
};

const emptyForm = {
  nombre: "",
  eleccion: "",
  categoria: "",
  descripcion: "",
  fotoFile: null,
  fotoPreview: null,
  videoTipo: "url", // "url" | "archivo"
  videoUrl: "",
  videoFile: null,
  enlacePropuestas: "",
};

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

const initialCandidatos = [
  {
    id: 1,
    nombre: "Carlos Mamani",
    eleccion: "Consejo Estudiantil 2026",
    categoria: "Presidente",
    descripcion: "Estudiante de 5to año con experiencia en gestión universitaria.",
    fotoPreview: null,
    videoTipo: "url",
    videoUrl: "https://youtube.com/watch?v=ejemplo",
    videoFile: null,
    enlacePropuestas: "https://drive.google.com/ejemplo",
  },
  {
    id: 2,
    nombre: "Ana Quispe",
    eleccion: "Consejo Estudiantil 2026",
    categoria: "Vicepresidente",
    descripcion: "Representante estudiantil con proyectos de innovación.",
    fotoPreview: null,
    videoTipo: "url",
    videoUrl: "",
    videoFile: null,
    enlacePropuestas: "",
  },
];

export default function AdminCandidatos() {
  const [candidatos, setCandidatos] = useState(initialCandidatos);
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [verCandidato, setVerCandidato] = useState(null);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [filtroEleccion, setFiltroEleccion] = useState("Todas");
  const [filtroCategoria, setFiltroCategoria] = useState("Todas");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setForm({ ...form, fotoFile: file, fotoPreview: preview });
  };

  const handleVideo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm({ ...form, videoFile: file });
  };

  const handleNuevo = () => {
    setEditando(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const handleEditar = (c) => {
    setEditando(c.id);
    setForm({ ...c });
    setShowModal(true);
  };

  const handleGuardar = () => {
    if (!form.nombre || !form.eleccion || !form.categoria || !form.descripcion) return;
    if (editando) {
      setCandidatos(candidatos.map((c) => c.id === editando ? { ...c, ...form } : c));
    } else {
      setCandidatos([...candidatos, { id: Date.now(), ...form }]);
    }
    setShowModal(false);
  };

  const handleEliminar = (id) => {
    setCandidatos(candidatos.filter((c) => c.id !== id));
    setConfirmarEliminar(null);
  };

  const categoriasFiltro = filtroEleccion !== "Todas"
    ? ["Todas", ...(categoriasDisponibles[filtroEleccion] || [])]
    : ["Todas"];

  const filtrados = candidatos.filter((c) => {
    const porEleccion = filtroEleccion === "Todas" || c.eleccion === filtroEleccion;
    const porCategoria = filtroCategoria === "Todas" || c.categoria === filtroCategoria;
    return porEleccion && porCategoria;
  });

  const agrupados = filtrados.reduce((acc, c) => {
    const key = `${c.eleccion} — ${c.categoria}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(c);
    return acc;
  }, {});

  return (
    <div style={{ padding: "22px 24px", fontFamily: "'Space Grotesk', sans-serif", color: "#fff", minHeight: "100vh" }}>

      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: "#fff", margin: 0, letterSpacing: "-0.5px" }}>
            Gestión de{" "}
            <em style={{ color: "#E8FF47", fontStyle: "italic" }}>Candidatos</em>
          </h1>
          <p style={{ fontSize: 12, color: "#444", margin: "5px 0 0" }}>
            {candidatos.length} candidatos registrados
          </p>
        </div>
        <button onClick={handleNuevo} style={{
          display: "flex", alignItems: "center", gap: 7,
          padding: "8px 16px", background: "#E8FF47", color: "#0A0A0A",
          border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif", cursor: "pointer",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Nuevo candidato
        </button>
      </div>

      {/* FILTROS */}
      <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Todas", ...eleccionesDisponibles].map((e) => (
            <button key={e} onClick={() => { setFiltroEleccion(e); setFiltroCategoria("Todas"); }}
              style={{
                padding: "5px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
                background: filtroEleccion === e ? "#E8FF4715" : "#111",
                color: filtroEleccion === e ? "#E8FF47" : "#444",
                border: filtroEleccion === e ? "0.5px solid #E8FF4730" : "0.5px solid #1E1E1E",
              }}
            >{e}</button>
          ))}
        </div>
        {filtroEleccion !== "Todas" && (
          <>
            <div style={{ width: "0.5px", height: 20, background: "#2A2A2A" }} />
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {categoriasFiltro.map((cat) => (
                <button key={cat} onClick={() => setFiltroCategoria(cat)}
                  style={{
                    padding: "5px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: filtroCategoria === cat ? "#38BDF815" : "#111",
                    color: filtroCategoria === cat ? "#38BDF8" : "#444",
                    border: filtroCategoria === cat ? "0.5px solid #38BDF830" : "0.5px solid #1E1E1E",
                  }}
                >{cat}</button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* CANDIDATOS AGRUPADOS */}
      {Object.keys(agrupados).length === 0 && (
        <div style={{
          background: "#111", border: "0.5px solid #1E1E1E", borderRadius: 10,
          padding: 40, textAlign: "center", color: "#333", fontSize: 13,
        }}>
          No hay candidatos registrados aún
        </div>
      )}

      {Object.entries(agrupados).map(([grupo, cands]) => (
        <div key={grupo} style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 10, color: "#444", textTransform: "uppercase", letterSpacing: "0.8px", whiteSpace: "nowrap" }}>
              {grupo}
            </span>
            <div style={{ flex: 1, height: "0.5px", background: "#1A1A1A" }} />
            <span style={{
              fontSize: 9, color: "#333", background: "#181818",
              border: "0.5px solid #222", padding: "2px 8px", borderRadius: 20,
            }}>{cands.length} candidatos</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
            {cands.map((c) => (
              <div key={c.id}
                style={{
                  background: "#111", border: "0.5px solid #1E1E1E", borderRadius: 12,
                  overflow: "hidden", transition: "border-color 0.15s, transform 0.15s",
                  position: "relative",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#E8FF4725"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#1E1E1E"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {/* FOTO */}
                <div style={{
                  height: 160, background: "#0E0E0E",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}>
                  {c.fotoPreview ? (
                    <img src={c.fotoPreview} alt={c.nombre}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2A2A2A" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      <span style={{ fontSize: 10, color: "#333" }}>Sin foto</span>
                    </div>
                  )}

                  {/* Glow effect */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, #111 0%, transparent 60%)",
                  }} />

                  {/* Badge categoría */}
                  <div style={{
                    position: "absolute", top: 10, left: 10,
                    background: "#E8FF4715", border: "0.5px solid #E8FF4730",
                    borderRadius: 20, padding: "3px 10px",
                    fontSize: 9, color: "#E8FF47", fontWeight: 600,
                    letterSpacing: "0.5px", textTransform: "uppercase",
                  }}>
                    {c.categoria}
                  </div>

                  {/* Iconos video / propuestas */}
                  <div style={{ position: "absolute", top: 10, right: 10, display: "flex", gap: 5 }}>
                    {(c.videoUrl || c.videoFile) && (
                      <div style={{
                        width: 24, height: 24, borderRadius: 6,
                        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#38BDF8",
                      }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                      </div>
                    )}
                    {c.enlacePropuestas && (
                      <div style={{
                        width: 24, height: 24, borderRadius: 6,
                        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#A78BFA",
                      }}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                {/* INFO */}
                <div style={{ padding: "14px 14px 12px" }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#ddd", margin: "0 0 4px" }}>{c.nombre}</p>
                  <p style={{ fontSize: 11, color: "#444", margin: "0 0 12px", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {c.descripcion}
                  </p>

                  {/* ACCIONES */}
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => setVerCandidato(c)} style={{
                      flex: 1, padding: "6px 0", borderRadius: 6,
                      background: "#181818", border: "0.5px solid #2A2A2A",
                      color: "#555", fontSize: 11, cursor: "pointer",
                      fontFamily: "'Space Grotesk', sans-serif", transition: "all 0.15s",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#38BDF830"; e.currentTarget.style.color = "#38BDF8"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#555"; }}
                    >Ver perfil</button>
                    <button onClick={() => handleEditar(c)} style={{
                      flex: 1, padding: "6px 0", borderRadius: 6,
                      background: "#181818", border: "0.5px solid #2A2A2A",
                      color: "#555", fontSize: 11, cursor: "pointer",
                      fontFamily: "'Space Grotesk', sans-serif", transition: "all 0.15s",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#E8FF4730"; e.currentTarget.style.color = "#E8FF47"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#555"; }}
                    >Editar</button>
                    <button onClick={() => setConfirmarEliminar(c)} style={{
                      width: 32, height: 32, borderRadius: 6,
                      background: "#181818", border: "0.5px solid #2A2A2A",
                      color: "#555", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.15s",
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#ff444430"; e.currentTarget.style.color = "#ff6666"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2A2A2A"; e.currentTarget.style.color = "#555"; }}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* MODAL CREAR / EDITAR */}
      {showModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 20,
        }} onClick={() => setShowModal(false)}>
          <div style={{
            background: "#111", border: "0.5px solid #2A2A2A",
            borderRadius: 14, padding: 24, width: "100%", maxWidth: 500,
            maxHeight: "90vh", overflowY: "auto",
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, color: "#fff", margin: "0 0 18px" }}>
              {editando ? "Editar candidato" : "Nuevo candidato"}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* FOTO */}
              <div>
                <label style={labelStyle}>Foto del candidato</label>
                <div style={{
                  display: "flex", alignItems: "center", gap: 12,
                }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 10,
                    background: "#0E0E0E", border: "0.5px solid #2A2A2A",
                    overflow: "hidden", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {form.fotoPreview ? (
                      <img src={form.fotoPreview} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    )}
                  </div>
                  <label style={{
                    flex: 1, padding: "9px 12px", borderRadius: 8,
                    background: "#0E0E0E", border: "0.5px solid #2A2A2A",
                    color: "#555", fontSize: 12, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    {form.fotoFile ? form.fotoFile.name : "Subir foto"}
                    <input type="file" accept="image/*" onChange={handleFoto} style={{ display: "none" }} />
                  </label>
                </div>
              </div>

              {/* NOMBRE */}
              <div>
                <label style={labelStyle}>Nombre completo</label>
                <input name="nombre" value={form.nombre} onChange={handleChange}
                  placeholder="Ej: Carlos Mamani" style={inputStyle} />
              </div>

              {/* ELECCIÓN */}
              <div>
                <label style={labelStyle}>Elección</label>
                <select name="eleccion" value={form.eleccion}
                  onChange={(e) => setForm({ ...form, eleccion: e.target.value, categoria: "" })}
                  style={{ ...inputStyle, cursor: "pointer" }}>
                  <option value="" style={{ background: "#111" }}>Selecciona una elección</option>
                  {eleccionesDisponibles.map((e) => (
                    <option key={e} value={e} style={{ background: "#111" }}>{e}</option>
                  ))}
                </select>
              </div>

              {/* CATEGORÍA */}
              <div>
                <label style={labelStyle}>Categoría</label>
                <select name="categoria" value={form.categoria} onChange={handleChange}
                  disabled={!form.eleccion}
                  style={{ ...inputStyle, cursor: form.eleccion ? "pointer" : "not-allowed", opacity: form.eleccion ? 1 : 0.4 }}>
                  <option value="" style={{ background: "#111" }}>Selecciona una categoría</option>
                  {(categoriasDisponibles[form.eleccion] || []).map((cat) => (
                    <option key={cat} value={cat} style={{ background: "#111" }}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* DESCRIPCIÓN */}
              <div>
                <label style={labelStyle}>Descripción / Propuesta breve</label>
                <textarea name="descripcion" value={form.descripcion} onChange={handleChange}
                  placeholder="Describe al candidato y sus propuestas..."
                  rows={3}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
              </div>

              {/* VIDEO */}
              <div>
                <label style={labelStyle}>Video de presentación</label>
                <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                  {["url", "archivo"].map((tipo) => (
                    <button key={tipo} onClick={() => setForm({ ...form, videoTipo: tipo })}
                      style={{
                        padding: "5px 14px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                        fontFamily: "'Space Grotesk', sans-serif",
                        background: form.videoTipo === tipo ? "#38BDF815" : "#0E0E0E",
                        color: form.videoTipo === tipo ? "#38BDF8" : "#444",
                        border: form.videoTipo === tipo ? "0.5px solid #38BDF830" : "0.5px solid #2A2A2A",
                      }}>
                      {tipo === "url" ? "🔗 Enlace" : "📁 Archivo"}
                    </button>
                  ))}
                </div>
                {form.videoTipo === "url" ? (
                  <input name="videoUrl" value={form.videoUrl} onChange={handleChange}
                    placeholder="https://youtube.com/watch?v=..." style={inputStyle} />
                ) : (
                  <label style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "9px 12px", borderRadius: 8,
                    background: "#0E0E0E", border: "0.5px solid #2A2A2A",
                    color: "#555", fontSize: 12, cursor: "pointer",
                  }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    {form.videoFile ? form.videoFile.name : "Seleccionar archivo de video"}
                    <input type="file" accept="video/*" onChange={handleVideo} style={{ display: "none" }} />
                  </label>
                )}
              </div>

              {/* ENLACE PROPUESTAS */}
              <div>
                <label style={labelStyle}>Enlace de propuestas (QR / Drive / Web)</label>
                <input name="enlacePropuestas" value={form.enlacePropuestas} onChange={handleChange}
                  placeholder="https://drive.google.com/..." style={inputStyle} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "transparent", border: "0.5px solid #2A2A2A",
                color: "#555", fontSize: 12, cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
              }}>Cancelar</button>
              <button onClick={handleGuardar} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "#E8FF47", border: "none",
                color: "#0A0A0A", fontSize: 12, fontWeight: 700,
                cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
              }}>{editando ? "Guardar cambios" : "Crear candidato"}</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL VER PERFIL */}
      {verCandidato && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }} onClick={() => setVerCandidato(null)}>
          <div style={{
            background: "#111", border: "0.5px solid #2A2A2A",
            borderRadius: 16, width: "100%", maxWidth: 420,
            overflow: "hidden", position: "relative",
          }} onClick={(e) => e.stopPropagation()}>

            {/* FOTO GRANDE */}
            <div style={{
              height: 200, background: "#0A0A0A",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden",
            }}>
              {verCandidato.fotoPreview ? (
                <img src={verCandidato.fotoPreview}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              )}

              {/* Gradiente */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, #111 0%, transparent 50%)",
              }} />

              {/* Glow de fondo */}
              <div style={{
                position: "absolute", bottom: -30, left: "50%",
                transform: "translateX(-50%)",
                width: 200, height: 80,
                background: "#E8FF47",
                opacity: 0.05,
                borderRadius: "50%",
                filter: "blur(30px)",
              }} />

              {/* Badge */}
              <div style={{
                position: "absolute", top: 12, left: 12,
                background: "#E8FF4715", border: "0.5px solid #E8FF4730",
                borderRadius: 20, padding: "3px 12px",
                fontSize: 9, color: "#E8FF47", fontWeight: 600,
                textTransform: "uppercase", letterSpacing: "0.8px",
              }}>
                {verCandidato.categoria}
              </div>

              {/* Cerrar */}
              <button onClick={() => setVerCandidato(null)} style={{
                position: "absolute", top: 12, right: 12,
                width: 28, height: 28, borderRadius: 8,
                background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
                border: "0.5px solid #2A2A2A", color: "#666",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* INFO */}
            <div style={{ padding: "16px 20px 20px" }}>
              <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, color: "#fff", margin: "0 0 2px" }}>
                {verCandidato.nombre}
              </p>
              <p style={{ fontSize: 11, color: "#444", margin: "0 0 14px" }}>
                {verCandidato.eleccion}
              </p>
              <p style={{ fontSize: 12, color: "#666", lineHeight: 1.7, margin: "0 0 16px" }}>
                {verCandidato.descripcion}
              </p>

              {/* Links */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {(verCandidato.videoUrl || verCandidato.videoFile) && (
                  <a href={verCandidato.videoUrl || "#"} target="_blank" rel="noreferrer"
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "10px 14px", borderRadius: 9,
                      background: "#38BDF810", border: "0.5px solid #38BDF820",
                      textDecoration: "none",
                    }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 6, background: "#38BDF815",
                      display: "flex", alignItems: "center", justifyContent: "center", color: "#38BDF8",
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                    </div>
                    <div>
                      <p style={{ fontSize: 11, color: "#38BDF8", fontWeight: 600, margin: 0 }}>Video de presentación</p>
                      <p style={{ fontSize: 10, color: "#444", margin: 0 }}>
                        {verCandidato.videoFile ? verCandidato.videoFile.name : "Ver en YouTube"}
                      </p>
                    </div>
                  </a>
                )}

                {verCandidato.enlacePropuestas && (
                  <a href={verCandidato.enlacePropuestas} target="_blank" rel="noreferrer"
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "10px 14px", borderRadius: 9,
                      background: "#A78BFA10", border: "0.5px solid #A78BFA20",
                      textDecoration: "none",
                    }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 6, background: "#A78BFA15",
                      display: "flex", alignItems: "center", justifyContent: "center", color: "#A78BFA",
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                      </svg>
                    </div>
                    <div>
                      <p style={{ fontSize: 11, color: "#A78BFA", fontWeight: 600, margin: 0 }}>Plan de propuestas</p>
                      <p style={{ fontSize: 10, color: "#444", margin: 0 }}>Ver documento completo</p>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ELIMINAR */}
      {confirmarEliminar && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }} onClick={() => setConfirmarEliminar(null)}>
          <div style={{
            background: "#111", border: "0.5px solid #2A2A2A",
            borderRadius: 14, padding: 24, width: 360,
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: "#ff444412", border: "0.5px solid #ff444430",
              display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6666" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
              </svg>
            </div>
            <h2 style={{ fontSize: 15, color: "#fff", margin: "0 0 6px", fontWeight: 600 }}>
              ¿Eliminar candidato?
            </h2>
            <p style={{ fontSize: 12, color: "#555", margin: "0 0 20px", lineHeight: 1.5 }}>
              Se eliminará a <strong style={{ color: "#ccc" }}>{confirmarEliminar.nombre}</strong> permanentemente.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setConfirmarEliminar(null)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "transparent", border: "0.5px solid #2A2A2A",
                color: "#555", fontSize: 12, cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
              }}>Cancelar</button>
              <button onClick={() => handleEliminar(confirmarEliminar.id)} style={{
                flex: 1, padding: "9px", borderRadius: 8,
                background: "#ff444420", border: "0.5px solid #ff444440",
                color: "#ff6666", fontSize: 12, fontWeight: 600,
                cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
              }}>Sí, eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}