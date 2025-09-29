import { useEffect, useState } from "react";
import "./Banner.css";

const slides = [
  { id: 1, text: "Promos de temporada", gradient: "linear-gradient(135deg, #0a7, #39d98a)" },
  { id: 2, text: "Envío gratis en compras mayores a S/150", gradient: "linear-gradient(135deg, #e63946, #ff758f)" },
  { id: 3, text: "Nuevas colecciones 2025", gradient: "linear-gradient(135deg, #ff9f1c, #ffbf69)" },
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bnr">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`bnr__slide ${i === index ? "active" : ""}`}
          style={{ background: s.gradient }}
        >
          <div className="bnr__bubbles">
            {Array.from({ length: 8 }).map((_, j) => (
              <span key={j} className="bubble" />
            ))}
          </div>
          <h2>{s.text}</h2>
        </div>
      ))}
      <div className="bnr__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`bnr__dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
