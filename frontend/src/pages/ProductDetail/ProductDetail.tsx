import React, { useEffect, useState } from "react";
import "./ProductDetail.css";
import { useParams } from "react-router-dom";
import { api } from "../../api/client";
import type { ProductFull, Review } from "../../types/models";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard/ProductCard";
import Stars from "../../components/Stars/Stars";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

type DetailResponse = {
  product: ProductFull;
  images: { url: string }[];
  related: ProductFull[];
  reviews: Review[];
};

export default function ProductDetail() {
  const { id } = useParams();
  const [data, setData] = useState<DetailResponse | null>(null);
  const { add } = useCart();
  const [main, setMain] = useState<string | undefined>(undefined);
  const [added, setAdded] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (!id) return;
    api<DetailResponse>(`/products/${id}`)
      .then((d) => {
        d.product.price = Number(d.product.price);
        d.product.rating = Number(d.product.rating ?? 0);
        setData(d);
        setMain(d.images?.[0]?.url || d.product.thumbnail);
        setRating(d.product.rating ?? 0);
      })
      .catch(() => {});
  }, [id]);

  if (!data) return <div style={{ padding: 16 }}>Cargando...</div>;
  const p = data.product;

  const handleAdd = () => {
    add(p, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleRate = async (val: number) => {
    setRating(val);
    try {
      await api(`/reviews`, {
        method: "POST",
        body: JSON.stringify({
          product_id: p.id,
          user_id: 1,
          rating: val,
          comment: "",
        }),
      });
    } catch {
      // silencioso
    }
  };

  return (
    <div className="pd">
      <div className="pd__top">
        <div className="pd__gallery">
          <div className="pd__mainWrap">
            <Zoom>
                <img
                    src={main || p.thumbnail}
                    alt={p.name}
                    className="pd__mainImg"
                />
            </Zoom>
          </div>
          <div className="pd__thumbs">
            {[p.thumbnail, ...(data.images || []).map((i) => i.url)].map(
              (u, i) => (
                <img key={i} src={u} alt={`thumb-${i}`} onClick={() => setMain(u)} />
              )
            )}
          </div>
        </div>

        <div className="pd__info">
          <h1>{p.name}</h1>

          <div className="pd__field">
            <span className="pd__label">Precio:</span>
            <span className="pd__value">S/ {Number(p.price).toFixed(2)}</span>
          </div>

          <div className="pd__field">
            <span className="pd__label">Valoración:</span>
            <Stars value={rating} onRate={handleRate} />
          </div>

          <div className="pd__field">
            <span className="pd__label">Descripción:</span>
            <p className="pd__value">{p.description}</p>
          </div>

          <div className="pd__actions">
            <button
              className={`pd__buy ${added ? "added" : ""}`}
              onClick={handleAdd}
            >
              {added ? "Añadido ✓" : "Añadir al carrito"}
            </button>
          </div>

          <div className="pd__delivery">
            Envío: 2–5 días • Costo según distrito
          </div>
        </div>
      </div>

      <h3>Productos relacionados</h3>
      <div className="pd__related">
        {data.related.map((r) => (
          <ProductCard key={r.id} {...r} />
        ))}
      </div>

      <h3>Valoraciones</h3>
      <div className="pd__reviews">
        {data.reviews.map((rv) => (
          <div key={rv.id} className="pd__review">
            <div>
              <strong>{rv.user_name}</strong> — <span>⭐ {rv.rating}</span>
            </div>
            <p>{rv.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
