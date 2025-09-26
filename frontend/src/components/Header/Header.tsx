import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/logo.png';
import { useState } from 'react';

export default function Header() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const buscar = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/categoria/0?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="hdr">
      <div className="hdr__top">
        <Link to="/" className="hdr__logo">
          <img src={logo} alt="Logo" />
        </Link>

        <nav className="hdr__nav">
          <NavLink to="/" className="hdr__link">Inicio</NavLink>

          <div className="hdr__dropdown">
            <span className="hdr__link">Categorías</span>
            <div className="hdr__menu">
              <Link to="/categoria/1">Tecnología y Electrónica</Link>
              <Link to="/categoria/2">Hogar y Mobiliario</Link>
              <Link to="/categoria/3">Salud y Belleza</Link>
              <Link to="/categoria/4">Moda y Accesorios</Link>
            </div>
          </div>

          <NavLink to="/categoria/0?order=popular" className="hdr__link">Ofertas y Promos</NavLink>
          <NavLink to="/categoria/0?recs=1" className="hdr__link">Recomendaciones</NavLink>
          <NavLink to="/cuenta" className="hdr__link">Mi Cuenta</NavLink>
          <NavLink to="/carrito" className="hdr__link">Carrito</NavLink>
        </nav>

        <form className="hdr__search" onSubmit={buscar}>
          <input
            placeholder="Buscar productos..."
            value={q}
            onChange={e=>setQ(e.target.value)}
          />
          <button>Buscar</button>
        </form>
      </div>
    </header>
  );
}
