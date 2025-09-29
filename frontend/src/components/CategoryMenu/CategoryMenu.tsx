import { useNavigate, useLocation } from "react-router-dom";
import "./CategoryMenu.css";

type Tag = { id: string; label: string };

const tags: Tag[] = [
  { id: "all", label: "Todo" },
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
  const location = useLocation();

  // Leemos el query param ?q= o mostramos "Todo" por defecto
  const params = new URLSearchParams(location.search);
  const current = params.get("q") ?? "Todo";

  const handleClick = (label: string) => {
    if (label === "Todo") {
      navigate("/categoria/0");
    } else {
      navigate(`/categoria/0?q=${encodeURIComponent(label)}`);
    }
  };

  return (
    <nav className="catm" aria-label="Categorías de productos">
      <div className="catm__tags">
        {tags.map((t) => {
          const isActive = current === t.label;
          return (
            <button
              key={t.id}
              onClick={() => handleClick(t.label)}
              className={`catm__tag ${isActive ? "active" : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
