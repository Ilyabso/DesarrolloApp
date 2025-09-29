import { useState } from "react";
import "./AccountModal.css";

type Props = {
  onClose: () => void;
};

const API_URL = import.meta.env.VITE_API_URL;

export default function AccountModal({ onClose }: Props) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPass, setShowPass] = useState(false);

  const [name, setName] = useState("");
  const [gender, setGender] = useState("hombre");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pass }),
      });
      if (res.ok) {
        const user = await res.json();
        localStorage.setItem("user", JSON.stringify(user));
        onClose();
      } else {
        const err = await res.json();
        alert(err.error || "Credenciales incorrectas");
      }
    } catch {
      alert("Error en conexión");
    }
  };

  const handleRegister = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, gender, email, password: pass }),
      });
      if (res.ok) {
        alert("Registro exitoso, ahora inicia sesión");
        setTab("login");
      } else {
        const err = await res.json();
        alert(err.error || "No se pudo registrar");
      }
    } catch {
      alert("Error en conexión");
    }
  };

  return (
    <div className="amodal__overlay">
      <div className="amodal">
        <button className="amodal__close" onClick={onClose}>✕</button>

        <div className="amodal__tabs">
          <button
            className={tab === "login" ? "active" : ""}
            onClick={() => setTab("login")}
          >
            Iniciar sesión
          </button>
          <button
            className={tab === "register" ? "active" : ""}
            onClick={() => setTab("register")}
          >
            Registrarse
          </button>
        </div>

        {tab === "login" && (
          <div className="amodal__form">
            <input
              type="email"
              placeholder="Correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="amodal__passwrap">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Contraseña"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
              <button
                type="button"
                className="amodal__toggle"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            <button className="amodal__btn" onClick={handleLogin}>
              Entrar
            </button>
          </div>
        )}

        {tab === "register" && (
          <div className="amodal__form">
            <input
              type="text"
              placeholder="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="hombre">Hombre</option>
              <option value="mujer">Mujer</option>
              <option value="otro">Otro</option>
            </select>
            <input
              type="email"
              placeholder="Correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="amodal__passwrap">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Contraseña"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
              />
              <button
                type="button"
                className="amodal__toggle"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            <button className="amodal__btn" onClick={handleRegister}>
              Crear cuenta
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
