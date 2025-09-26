import './Filters.css';

type Props = {
  onChange: (filters: Record<string,string>) => void;
  initial?: Record<string,string>;
};

export default function Filters({ onChange, initial }: Props) {
  const emit = (name: string, value: string) => onChange({ ...(initial||{}), [name]: value });

  return (
    <div className="flt">
      <input type="number" placeholder="Precio min" onChange={e=>emit('min', e.target.value)} />
      <input type="number" placeholder="Precio max" onChange={e=>emit('max', e.target.value)} />
      <select onChange={e=>emit('brand', e.target.value)}>
        <option value="">Marca</option>
        <option>TechX</option><option>Soundy</option><option>ChefPlus</option><option>Belle</option><option>MoveIt</option>
      </select>
    </div>
  );
}
