import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/logo.png";
import { useState, useEffect } from "react";
import AccountModal from "../AccountModal/AccountModal";

export default function Header() {
  const [q, setQ] = useState("");
  const [showAccount, setShowAccount] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  const buscar = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/categoria/0?q=${encodeURIComponent(q)}`);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="hdr">
      <div className="hdr__top">
        <Link to="/" className="hdr__logo">
          <img src={logo} alt="Logo" />
        </Link>

        <nav className="hdr__nav">
          <NavLink to="/" className="hdr__link">
            Inicio
          </NavLink>

          <div className="hdr__dropdown">
            <span className="hdr__link">Categorías</span>
            <div className="hdr__menu">
              <Link to="/categoria/1">Tecnología y Electrónica</Link>
              <Link to="/categoria/2">Hogar y Mobiliario</Link>
              <Link to="/categoria/3">Salud y Belleza</Link>
              <Link to="/categoria/4">Moda y Accesorios</Link>
            </div>
          </div>

          <NavLink to="/categoria/0?order=popular" className="hdr__link">
            Ofertas y Promos
          </NavLink>
          <NavLink to="/categoria/0?recs=1" className="hdr__link">
            Recomendaciones
          </NavLink>

          {user ? (
            <div className="hdr__dropdown">
              {/* Este sí lleva a la página /cuenta */}
              <NavLink to="/cuenta" className="hdr__link">
                {user.name}
              </NavLink>
              <div className="hdr__menu">
                <Link to="/cuenta">Mi cuenta</Link>
                <Link to="/" onClick={logout} className="logout-link">
                  Cerrar sesión
                </Link>
              </div>
            </div>
          ) : (
            <span
              className="hdr__link hdr__link--btn"
              onClick={() => setShowAccount(true)}
            >
              Mi Cuenta
            </span>
          )}

          <NavLink to="/carrito" className="hdr__link">
            Carrito
          </NavLink>
        </nav>

        <form className="hdr__search" onSubmit={buscar}>
          <input
            placeholder="Buscar productos..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button>Buscar</button>
        </form>
      </div>

      {showAccount && (
        <AccountModal onClose={() => setShowAccount(false)} />
      )}
    </header>
  );
}
