import React, { useState } from "react";
import "./Cart.css";
import { useCart } from "../../context/CartContext";
import { api } from "../../api/client";
import PaymentModal from "../../components/PaymentModal/PaymentModal";

export default function Cart() {
  const { items, remove, setQty, total, clear } = useCart();
  const [showPayment, setShowPayment] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePay = async (method: string) => {
    setLoading(true);
    try {
      const payload = {
        items: items.map((i) => ({
          product_id: i.product.id,
          quantity: i.quantity,
        })),
        address: "Simulated Address",
        note: `Pago simulado via ${method}`,
      };
      const res = await api<{ order_id: number }>(`/pedir/1`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      await new Promise((r) => setTimeout(r, 1200));
      setLoading(false);
      setShowPayment(false);
      clear();
      alert(`Pago simulado con éxito\nOrden #${res.order_id}`);
    } catch (e: any) {
      setLoading(false);
      alert("Error simulando pago: " + (e.message || e));
    }
  };

  return (
    <div className="cart">
      <h1>Carrito de Compras</h1>
      {items.length === 0 ? (
        <div className="cart__empty">Tu carrito está vacío</div>
      ) : (
        <>
          <div className="cart__list">
            {items.map((it) => (
              <div className="cart__row" key={it.product.id}>
                <img src={it.product.thumbnail} alt={it.product.name} />
                <div className="cart__title">{it.product.name}</div>
                <div className="cart__price">
                  S/ {it.product.price.toFixed(2)}
                </div>
                <input
                  className="cart__qty"
                  type="number"
                  min={1}
                  value={it.quantity}
                  onChange={(e) =>
                    setQty(it.product.id, Number(e.target.value) || 1)
                  }
                />
                <div className="cart__subtotal">
                  S/ {(it.product.price * it.quantity).toFixed(2)}
                </div>
                <button
                  className="cart__remove"
                  onClick={() => remove(it.product.id)}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="cart__summary">
            <div>
              Total: <strong>S/ {total.toFixed(2)}</strong>
            </div>
            <div>
              <button
                className="cart__btn"
                onClick={() => setShowPayment(true)}
              >
                Pagar
              </button>
            </div>
          </div>
        </>
      )}

      {showPayment && (
        <PaymentModal
          amount={total}
          destinationName="Mi Tienda"
          onClose={() => setShowPayment(false)}
          onPay={handlePay}
          loading={loading}
        />
      )}
    </div>
  );
}
