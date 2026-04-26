import { useState } from "react";
import "./App.css";

type View =
  | "inicio"
  | "menu"
  | "test"
  | "mapa"
  | "aprender"
  | "botar"
  | "consejos";

export default function App() {
  const [view, setView] = useState<View>("inicio");

  const [infoMapa, setInfoMapa] = useState("");
  const [texto, setTexto] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [index, setIndex] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [testTerminado, setTestTerminado] = useState(false);

  const preguntas = [
    {
      pregunta: "¿Dónde botar una botella plástica?",
      img: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
      opciones: ["Caneca blanca (reciclables)", "Caneca verde", "Caneca negra"],
      correcta: "Caneca blanca (reciclables)",
    },
    {
      pregunta: "¿Dónde botar restos de comida?",
      img: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
      opciones: ["Caneca verde", "Caneca blanca (reciclables)", "Caneca negra"],
      correcta: "Caneca verde",
    },
    {
      pregunta: "¿Dónde botar papel?",
      img: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
      opciones: ["Caneca blanca (reciclables)", "Caneca negra", "Caneca verde"],
      correcta: "Caneca blanca (reciclables)",
    },
    {
      pregunta: "¿Dónde botar basura contaminada?",
      img: "https://cdn-icons-png.flaticon.com/512/565/565547.png",
      opciones: ["Caneca negra", "Caneca blanca (reciclables)", "Caneca verde"],
      correcta: "Caneca negra",
    },
    {
      pregunta: "¿Dónde botar vidrio?",
      img: "https://cdn-icons-png.flaticon.com/512/2909/2909763.png",
      opciones: ["Caneca blanca (reciclables)", "Caneca verde", "Caneca negra"],
      correcta: "Caneca blanca (reciclables)",
    },
  ];

  // ================= TEST =================
  const responder = (op: string) => {
    let nuevosPuntos = puntos;

    if (op === preguntas[index].correcta) {
      nuevosPuntos++;
      setPuntos(nuevosPuntos);
    }

    if (index < preguntas.length - 1) {
      setIndex(index + 1);
    } else {
      setTestTerminado(true);
    }
  };

  // ================= INICIO =================
  if (view === "inicio") {
    return (
      <div className="container center">
        <h1 className="logo"> 🌱 EcoFlorencia ♻️</h1>
        <button className="btn green big" onClick={() => setView("menu")}>
          Iniciar
        </button>
      </div>
    );
  }

  // ================= MENU =================
  if (view === "menu") {
    return (
      <div className="container">
        <h2 className="titulo">Bienvenidos a EcoFlirencia🌱✨</h2>

        <p style={{ textAlign: "center", marginBottom: "15px" }}>
          Cuidar el medio ambiente es responsabilidad de todos. 🌍 Cada pequeña
          acción cuenta para construir un futuro más sostenible.
        </p>

        <button className="btn green" onClick={() => setView("aprender")}>
          🤓 Aprender 🧠
        </button>

        <button className="btn blue" onClick={() => setView("test")}>
          Test📝
        </button>

        <button className="btn orange" onClick={() => setView("mapa")}>
          📍 Mapa 🗺️
        </button>

        <button className="btn purple" onClick={() => setView("botar")}>
          ¿Dónde botar? ❓🔍
        </button>

        <button className="btn teal" onClick={() => setView("consejos")}>
          😊 Consejos 🤝
        </button>

        <button className="btn gray" onClick={() => setView("inicio")}>
          Inicio✨
        </button>
      </div>
    );
  }

  // ================= APRENDER (ORIGINAL RESTAURADO) =================
  if (view === "aprender") {
    return (
      <div className="container">
        <h2>Clasificación de residuos en Colombia ♻️</h2>

        <div className="card img-card">
          <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" />
          <h4>🟢 Caneca Verde (Orgánicos)</h4>
          <p>
            Restos de comida, cáscaras y residuos naturales. Se descomponen
            fácilmente y pueden convertirse en abono.
          </p>
        </div>

        <div className="card img-card">
          <img src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png" />
          <h4>⚪ Caneca Blanca (Reciclables)</h4>
          <p>
            Plástico, papel, cartón y vidrio. Deben estar limpios y secos para
            poder ser reciclados correctamente.
          </p>
        </div>

        <div className="card img-card">
          <img src="https://cdn-icons-png.flaticon.com/512/565/565547.png" />
          <h4>⚫ Caneca Negra (No aprovechables)</h4>
          <p>
            Papel sucio, servilletas, residuos contaminados o que no se pueden
            reciclar.
          </p>
        </div>

        <button className="btn gray" onClick={() => setView("menu")}>
          Volver
        </button>
      </div>
    );
  }

  // ================= MAPA (INTACTO) =================
  if (view === "mapa") {
    return (
      <div className="container">
        <h2>Puntos ecológicos 📍</h2>

        <div className="mapa-container">
          <img
            src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
            className="mapa-img"
          />

          <div
            className="punto rojo"
            style={{ top: "30%", left: "40%" }}
            onClick={() => setInfoMapa("📍 Parque Santander ♻️")}
          />

          <div
            className="punto azul"
            style={{ top: "20%", left: "60%" }}
            onClick={() => setInfoMapa("📍 Universidad Amazonia ♻️")}
          />

          <div
            className="punto verde"
            style={{ top: "50%", left: "30%" }}
            onClick={() => setInfoMapa("📍 Barrio La Consolata ♻️")}
          />

          <div
            className="punto amarillo"
            style={{ top: "60%", left: "55%" }}
            onClick={() => setInfoMapa("📍 Gran Plaza Florencia ♻️")}
          />
        </div>

        {infoMapa && <div className="card">{infoMapa}</div>}

        <button className="btn gray" onClick={() => setView("menu")}>
          Volver
        </button>
      </div>
    );
  }

  // ================= BOTAR (ORIGINAL) =================
  if (view === "botar") {
    return (
      <div className="container center">
        <h2>¿Dónde botar?</h2>

        <button className="btn gray" onClick={() => setView("menu")}>
          Volver
        </button>
      </div>
    );
  }

  // ================= CONSEJOS (ORIGINAL) =================
  if (view === "consejos") {
    return (
      <div className="container">
        <h2>Consejos ecológicos 🌱</h2>

        <div className="card">♻️ Recicla → Reduce contaminación</div>
        <div className="card">💧 Ahorra agua → Protege el planeta</div>
        <div className="card">🌳 Reduce plástico → Menos daño ambiental</div>

        <button className="btn gray" onClick={() => setView("menu")}>
          Volver
        </button>
      </div>
    );
  }

  // ================= TEST (ARREGLADO FINAL) =================
  if (view === "test") {
    const p = preguntas[index];
    const aprobado = puntos >= 4;

    return (
      <div className="container center">
        {!testTerminado ? (
          <>
            <h3>{p.pregunta}</h3>

            <img src={p.img} className="img-test" />

            {p.opciones.map((op) => (
              <button
                key={op}
                className={`btn ${
                  op.includes("blanca")
                    ? "white"
                    : op.includes("verde")
                    ? "green"
                    : "black"
                }`}
                onClick={() => responder(op)}
              >
                {op}
              </button>
            ))}

            <button className="btn gray" onClick={() => setView("menu")}>
              Volver
            </button>
          </>
        ) : (
          <div className="card">
            <h3>
              {aprobado
                ? "🌱 Excelente bien hecho"
                : "😢 Oups, qué mal, vuelve a intentarlo"}
            </h3>

            <button
              className="btn green"
              onClick={() => {
                setIndex(0);
                setPuntos(0);
                setTestTerminado(false);
              }}
            >
              Reintentar
            </button>

            <button className="btn gray" onClick={() => setView("menu")}>
              Volver al inicio
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
