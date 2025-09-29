import { useEffect, useState } from "react";
import "./Account.css";

type User = {
  id: number;
  name: string;
  email: string;
  gender?: string;
  created_at?: string;
};

const API_URL = import.meta.env.VITE_API_URL;

export default function Account() {
  const [user, setUser] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("otro");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);
      setName(parsed.name || "");
      setEmail(parsed.email || "");
      setGender(parsed.gender || "otro");
    }
  }, []);

  if (!user) {
    return (
      <div className="account">
        <h1>Mi Cuenta</h1>
        <p>No has iniciado sesión.</p>
      </div>
    );
  }

  const handleSave = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/update/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, gender, password }),
      });

      if (res.ok) {
        const updated = await res.json();
        setUser(updated);
        localStorage.setItem("user", JSON.stringify(updated));
        setEditing(false);
        alert("Datos actualizados correctamente");
      } else {
        const err = await res.json();
        alert(err.error || "No se pudo actualizar");
      }
    } catch {
      alert("Error de conexión");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="account">
      <h1>Mi Cuenta</h1>

      <div className="account__card">
        {!editing ? (
          <>
            <div className="account__info">
              <p><span>👤</span> <strong>Nombre:</strong> {user.name}</p>
              <p><span>📧</span> <strong>Correo:</strong> {user.email}</p>
              <p><span>⚥</span> <strong>Género:</strong>{" "}
                {user.gender === "hombre"
                  ? "Hombre"
                  : user.gender === "mujer"
                  ? "Mujer"
                  : "Otro"}
              </p>
              {user.created_at && (
                <p><span>📅</span> <strong>Registrado:</strong>{" "}
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              )}
            </div>

            <div className="account__actions">
              <button onClick={() => setEditing(true)}>Editar</button>
              <button className="logout" onClick={handleLogout}>Cerrar sesión</button>
            </div>
          </>
        ) : (
          <form
            className="account__form"
            onSubmit={(e) => { e.preventDefault(); handleSave(); }}
          >
            <label>
              Nombre
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Correo
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Género
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="hombre">Hombre</option>
                <option value="mujer">Mujer</option>
                <option value="otro">Otro</option>
              </select>
            </label>
            <label>
              Nueva contraseña (opcional)
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <div className="account__actions">
              <button type="submit">Guardar cambios</button>
              <button type="button" onClick={() => setEditing(false)}>Cancelar</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
