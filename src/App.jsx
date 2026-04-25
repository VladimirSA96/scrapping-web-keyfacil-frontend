import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    ruc: "",
    type: "03",
    serie: "",
    number: "",
    issue_date: "",
    total: ""
  });

  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const buscar = async () => {
    setLoading(true);
    setResultado(null);
    setPdfUrl(null);
    setForm(null);

    try {
      const res = await axios.post("http://localhost:3000/api/comprobante", form);
      setResultado(res.data);
    } catch (error) {
      alert("No encontrado o error");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginTop: 30, marginBottom: 40 }}>Consulta de Comprobante</h1>

      <input style={{ marginBottom: 15, padding: 10, width: 300 }} name="ruc" placeholder="RUC" onChange={handleChange} /><br />

      <select style={{ marginBottom: 15, padding: 10, width: 324 }} name="type" onChange={handleChange}>
        <option value="03">Boleta</option>
        <option value="01">Factura</option>
      </select><br />

      <input style={{ marginBottom: 15, padding: 10, width: 300 }} name="serie" placeholder="Serie" onChange={handleChange} /><br />
      <input style={{ marginBottom: 15, padding: 10, width: 300 }} name="number" placeholder="Número" onChange={handleChange} /><br />
      <input style={{ marginBottom: 15, padding: 10, width: 300 }} name="issue_date" placeholder="Fecha (dd-mm-yyyy)" onChange={handleChange} /><br />
      <input style={{ marginBottom: 15, padding: 10, width: 300 }} name="total" placeholder="Total" onChange={handleChange} /><br />

      <button style={{ marginBottom: 15, padding: 15, width: 340, border: "none", backgroundColor: "blue", cursor: "pointer" }} onClick={buscar} disabled={loading}>
        {loading ? "Buscando..." : "Buscar y Descargar"}
      </button>

      {resultado && (
        <div style={{ marginTop: 20 }}>
          <h3>Resultado</h3>
          <p><b>Cliente:</b> {resultado.data.client_name}</p>
          <p><b>Total:</b> {resultado.data.computed.total}</p>
          <p><b>Archivo:</b> {resultado.archivo}</p>
        </div>
      )}

      {/* Boton para Abril Modal */}
      {resultado && (
        <button style={{ cursor: "pointer", background: "#58C658", padding: 15, border: "none", width: 200, marginTop: 15 }} onClick={() => setPdfUrl(resultado?.archivo)} disabled={!resultado}>
          Ver PDF
        </button>
      )}

      {/* Modal */}
      {pdfUrl && (
        <div style={styles.overlay}>
          <div style={styles.modal}>

            {/* HEADER */}
            <div style={styles.header}>
              <span>Vista previa del comprobante</span>
              <button style={styles.close} onClick={() => setPdfUrl(null)}>
                ✕
              </button>
            </div>

            {/* PDF */}
            <iframe
              src={pdfUrl}
              style={styles.iframe}
              title="PDF"
            />
          </div>
        </div>
      )}
    </div>
  )
};


const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.8)",
    backdropFilter: "blur(5px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 999
  },
  modal: {
    width: "90%",
    maxWidth: "1000px",
    height: "100%",
    background: "#1e1e1e",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
    overflow: "hidden"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 15px",
    background: "#2a2a2a",
    color: "#fff",
    fontSize: "14px"
  },
  close: {
    background: "#ff4d4f",
    border: "none",
    color: "#fff",
    borderRadius: "6px",
    padding: "5px 10px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  iframe: {
    flex: 1,
    width: "100%",
    border: "none",
    background: "#fff"
  }
}

export default App;