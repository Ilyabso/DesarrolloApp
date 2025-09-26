import React from "react";
import "./Stars.css";

export default function Stars({
  value = 0,
  onRate,
}: {
  value?: number;
  onRate?: (v: number) => void;
}) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          className={`star ${n <= Math.round(value) ? "filled" : ""}`}
          onClick={() => onRate?.(n)}
          aria-label={`Rate ${n}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
