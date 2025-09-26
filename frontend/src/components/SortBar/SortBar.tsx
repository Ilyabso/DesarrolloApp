import './SortBar.css';

export default function SortBar({ onSort }: { onSort: (v: string)=>void }) {
  return (
    <div className="sortbar">
      <span>Ordenar por:</span>
      <select onChange={e=>onSort(e.target.value)}>
        <option value="">Relevancia</option>
        <option value="popular">Popularidad</option>
        <option value="price_asc">Precio ↑</option>
        <option value="price_desc">Precio ↓</option>
        <option value="new">Novedades</option>
      </select>
    </div>
  );
}
