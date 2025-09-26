import './Recommendations.css';
import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { Product } from '../../types/models';
import ProductCard from '../ProductCard/ProductCard';

export default function Recommendations({ userId=1 }: { userId?: number }) {
  const [items, setItems] = useState<Product[]>([]);
  useEffect(()=>{ api<Product[]>(`/recomendacion/${userId}`).then(setItems).catch(()=>{}); }, [userId]);
  if (!items.length) return null;

  return (
    <section className="recs">
      <h3>Recomendaciones para ti</h3>
      <div className="recs__grid">
        {items.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </section>
  );
  
}
