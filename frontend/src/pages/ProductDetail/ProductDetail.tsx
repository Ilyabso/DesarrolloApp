import { useEffect, useState } from "react";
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
  const [main, setMain] = useState<string>();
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

  return (
    <div className="pd">
      <div className="pd__top">
        {/* Galería */}
        <div className="pd__gallery">
          <div className="pd__thumbs">
            {[p.thumbnail, ...(data.images || []).map((i) => i.url)].map(
              (u, i) => (
                <img
                  key={i}
                  src={u}
                  alt={`thumb-${i}`}
                  className={`pd__thumb ${main === u ? "active" : ""}`}
                  onClick={() => setMain(u)}
                />
              )
            )}
          </div>
          <div className="pd__mainWrap">
            <Zoom>
              <img src={main || p.thumbnail} alt={p.name} className="pd__mainImg" />
            </Zoom>
          </div>
        </div>

        {/* Info */}
        <div className="pd__info">
          <h1 className="pd__title">{p.name}</h1>

          <div className="pd__price">S/ {Number(p.price).toFixed(2)}</div>

          <div className="pd__rating">
            <Stars value={rating} />
            <span className="pd__ratingVal">{rating.toFixed(1)} / 5</span>
          </div>

          <p className="pd__desc">{p.description}</p>

          <button
            className={`pd__buy ${added ? "added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "Añadido ✓" : "Añadir al carrito"}
          </button>

          <div className="pd__delivery">Envío: 2–5 días • Costo según distrito</div>
        </div>
      </div>

      {/* Relacionados */}
      <h3 className="pd__subtitle">Productos relacionados</h3>
      <div className="pd__related">
        {data.related.map((r) => (
          <ProductCard key={r.id} {...r} />
        ))}
      </div>

      {/* Reseñas */}
      <h3 className="pd__subtitle">Valoraciones</h3>
      <div className="pd__reviews">
        {data.reviews.map((rv) => (
          <div key={rv.id} className="pd__review">
            <div className="pd__reviewHead">
              <strong>{rv.user_name}</strong> — ⭐ {rv.rating}
            </div>
            <p>{rv.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
