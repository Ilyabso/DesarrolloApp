import { useState } from "react";
import "./ProductCard.css";
import { Link } from "react-router-dom";
import type { Product } from "../../types/models";
import { useCart } from "../../context/CartContext";
import Stars from "../Stars/Stars";

export default function ProductCard({
  id,
  name,
  description,
  thumbnail,
  rating = 0,
  price,
}: Product) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add({ id, name, description, thumbnail, rating, price }, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="pcard" aria-label={`Producto: ${name}`}>
      <Link to={`/producto/${id}`} className="pcard__imgWrap">
        <img
          src={thumbnail}
          alt={`Imagen de ${name}`}
          loading="lazy"
        />
      </Link>

      <div className="pcard__body">
        <Link to={`/producto/${id}`} className="pcard__title">
          {name}
        </Link>
        {description && (
          <p className="pcard__desc" title={description}>
            {description}
          </p>
        )}

        <div className="pcard__meta">
          <Stars value={rating} />
          <div className="pcard__price">S/ {Number(price).toFixed(2)}</div>
        </div>

        <button
          className={`pcard__btn ${added ? "added" : ""}`}
          onClick={handleAdd}
          aria-live="polite"
        >
          {added ? "Añadido ✓" : "Añadir al carrito"}
        </button>
      </div>
    </article>
  );
}
