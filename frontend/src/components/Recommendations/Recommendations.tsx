import "./Recommendations.css";
import { useEffect, useState } from "react";
import { api } from "../../api/client";
import { Product } from "../../types/models";
import ProductCard from "../ProductCard/ProductCard";

type Props = { userId?: number };

export default function Recommendations({ userId = 1 }: Props) {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    api<Product[]>(`/recomendacion/${userId}`)
      .then((res) => setItems(res))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return (
      <section className="recs">
        <h3>Recomendaciones para ti</h3>
        <p className="recs__loading">Cargando...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="recs">
        <h3>Recomendaciones para ti</h3>
        <p className="recs__error">No se pudieron cargar recomendaciones.</p>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="recs">
        <h3>Top populares</h3>
        <p className="recs__empty">Aún no tienes historial, mira lo más popular:</p>
        <div className="recs__grid">
          {/* Aquí podrías hacer otra llamada a `/productos/top` o similar */}
          <p className="recs__placeholder">[Cargar productos populares aquí]</p>
        </div>
      </section>
    );
  }

  return (
    <section className="recs">
      <h3>Recomendaciones para ti</h3>
      <div className="recs__carousel">
        {items.map((p) => (
          <div className="recs__slide" key={p.id}>
            <ProductCard {...p} />
          </div>
        ))}
      </div>
    </section>
  );
}
