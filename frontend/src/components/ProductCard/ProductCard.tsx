import React, { useState } from "react";
import "./ProductCard.css";
import { Link } from "react-router-dom";
import type { Product } from "../../types/models";
import { useCart } from "../../context/CartContext";
import Stars from "../Stars/Stars";

export default function ProductCard(p: Product) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(p, 1);
    setAdded(true);
    setTimeout(()=>setAdded(false), 1800);
  };

  return (
    <article className="pcard">
      <Link to={`/producto/${p.id}`} className="pcard__imgWrap">
        <img src={p.thumbnail} alt={p.name} />
      </Link>
      <div className="pcard__body">
        <Link to={`/producto/${p.id}`} className="pcard__title">{p.name}</Link>
        <div className="pcard__desc">{p.description ?? ""}</div>
        <div className="pcard__meta">
          <Stars value={p.rating ?? 0} />
          <div className="pcard__price">S/ {Number(p.price).toFixed(2)}</div>
        </div>
        <button className={`pcard__btn ${added ? "added" : ""}`} onClick={handleAdd}>
          {added ? "Añadido ✓" : "Añadir al carrito"}
        </button>
      </div>
    </article>
  );
}
