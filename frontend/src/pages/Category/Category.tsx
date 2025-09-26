import React, { useEffect, useState } from "react";
import "./Category.css";
import { useParams, useSearchParams } from "react-router-dom";
import { api } from "../../api/client";
import type { Product } from "../../types/models";
import ProductCard from "../../components/ProductCard/ProductCard";
import CategoryMenu from "../../components/CategoryMenu/CategoryMenu";

export default function Category() {
  const { id } = useParams();
  const [sp, setSp] = useSearchParams();
  const [items, setItems] = useState<Product[]>([]);
  const catId = Number(id || 0);

  const fetchProducts = () => {
    const params = new URLSearchParams(sp);
    if (id && id !== "0") params.set("category_id", id);
    api<Product[]>(`/products?${params.toString()}`).then(setItems).catch(()=>setItems([]));
  };

  useEffect(fetchProducts, [id, sp.toString()]);

  // show gender filter only for category 3 and 4:
  const showGender = catId === 3 || catId === 4;

  return (
    <div className="cat">
      <CategoryMenu />
      <div className="cat__filters">
        {showGender && (
          <div className="cat__gender">
            <button onClick={() => setSp(prev => { prev.set("gender","hombre"); return prev;})}>Hombre</button>
            <button onClick={() => setSp(prev => { prev.set("gender","mujer"); return prev;})}>Mujer</button>
            <button onClick={() => { setSp(new URLSearchParams()); }}>Todos</button>
          </div>
        )}
      </div>

      <div className="cat__grid">
        {items.map(p => <ProductCard key={p.id} {...p} />)}
      </div>
    </div>
  );
}
