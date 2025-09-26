import './Home.css';
import Banner from '../../components/Banner/Banner';
import CategoryMenu from '../../components/CategoryMenu/CategoryMenu';
import Recommendations from '../../components/Recommendations/Recommendations';
import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { Product } from '../../types/models';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function Home() {
  const [ranking, setRanking] = useState<Product[]>([]);
  useEffect(()=>{ api<Product[]>('/ranking').then(setRanking).catch(()=>{}); }, []);
  return (
    <div className="home">
      <Banner />
      <CategoryMenu />
      <Recommendations userId={1} />
      <h3>Top populares</h3>
      <div className="home__grid">
        {ranking.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
}
