import React from "react";
import "./CategoryMenu.css";
import { useNavigate } from "react-router-dom";

const tags = [
  { id: "computadoras", label: "Computadoras" },
  { id: "audio", label: "Audio/Video" },
  { id: "consolas", label: "Consolas" },
  { id: "wearables", label: "Wearables" },
  { id: "muebles", label: "Muebles" },
  { id: "cocina", label: "Cocina" },
  { id: "electro", label: "Electrodomésticos" },
  { id: "decor", label: "Decoración" },
  { id: "cosmeticos", label: "Cosméticos" },
  { id: "bienestar", label: "Bienestar" },
  { id: "fitness", label: "Fitness" },
  { id: "cuidado", label: "Cuidado Personal" },
  { id: "ropa", label: "Ropa" },
  { id: "accesorios", label: "Accesorios" },
  { id: "calzado", label: "Calzado" },
];

export default function CategoryMenu() {
  const navigate = useNavigate();
  return (
    <div className="catm">
      <div className="catm__tags">
        {tags.map(t => (
          <button key={t.id} onClick={() => navigate(`/categoria/0?q=${encodeURIComponent(t.label)}`)} className="catm__tag">
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
