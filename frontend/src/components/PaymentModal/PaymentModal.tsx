import React, { useState } from "react";
import "./PaymentModal.css";

type Props = {
  onClose: () => void;
  onPay: (method: string, details: Record<string, any>) => void;
  loading?: boolean; // external loading (optional)
  amount: number; // monto a pagar (obligatorio ahora)
  destinationName?: string; // destino (ej. "Yape" / "Tienda")
  defaultPhone?: string; // opcional
};

export default function PaymentModal({
  onClose,
  onPay,
  loading: externalLoading = false,
  amount,
  destinationName = "Yape",
  defaultPhone = "",
}: Props) {
  const [method, setMethod] = useState<"Plin" | "Yape" | "PayPal">("Plin");
  const [phone, setPhone] = useState(defaultPhone);
  const [email, setEmail] = useState("");
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [operationCode, setOperationCode] = useState<string | null>(null);
  const [timestamp, setTimestamp] = useState<string | null>(null);

  const isLoading = externalLoading || processing;

  function validate(): boolean {
    if (method === "PayPal") {
      return /\S+@\S+\.\S+/.test(email);
    } else {
      return /^\d{7,12}$/.test(phone);
    }
  }

  function genOperationCode() {
    return Math.floor(10000000 + Math.random() * 90000000).toString();
  }

  async function handlePay() {
    if (!validate()) {
      alert(
        method === "PayPal"
          ? "Introduce un email válido."
          : "Introduce un número de teléfono válido (solo dígitos)."
      );
      return;
    }

    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1400));

    const op = genOperationCode();
    const now = new Date();
    setOperationCode(op);
    setTimestamp(now.toLocaleString());

    setProcessing(false);
    setSucceeded(true);

    onPay(method, {
      amount,
      method,
      phone: method !== "PayPal" ? phone : undefined,
      email: method === "PayPal" ? email : undefined,
      operationCode: op,
      timestamp: now.toISOString(),
    });
  }

  function closeAll() {
    setSucceeded(false);
    setOperationCode(null);
    setTimestamp(null);
    setProcessing(false);
    onClose();
  }

  return (
    <div className="pm__backdrop" role="dialog" aria-modal="true" aria-label="Efectuar pago">
      <div className="pm__modal">
        {!succeeded ? (
          <>
            <header className="pm__header">
              <div className="pm__logoPlaceholder">💳</div>
              <h3 className="pm__title">Simular pago</h3>
              <div className="pm__amount">
                S/ <span className="pm__amountVal">{amount.toFixed(2)}</span>
              </div>
            </header>

            <p className="pm__subtitle">Elige el método de pago (simulado):</p>

            <div className="pm__methods" role="radiogroup" aria-label="Métodos de pago">
              <label className={`pm__method ${method === "Plin" ? "pm__method--active" : ""}`}>
                <input
                  type="radio"
                  name="m"
                  checked={method === "Plin"}
                  onChange={() => setMethod("Plin")}
                />
                <div className="pm__methodLabel">
                  <div className="pm__methodIcon">💬</div>
                  <div>
                    <div className="pm__methodName">Plin</div>
                    <div className="pm__methodSmall">Transf. por celular</div>
                  </div>
                </div>
              </label>

              <label className={`pm__method ${method === "Yape" ? "pm__method--active" : ""}`}>
                <input
                  type="radio"
                  name="m"
                  checked={method === "Yape"}
                  onChange={() => setMethod("Yape")}
                />
                <div className="pm__methodLabel">
                  <div className="pm__methodIcon">📲</div>
                  <div>
                    <div className="pm__methodName">Yape</div>
                    <div className="pm__methodSmall">Pago rápido con celular</div>
                  </div>
                </div>
              </label>

              <label className={`pm__method ${method === "PayPal" ? "pm__method--active" : ""}`}>
                <input
                  type="radio"
                  name="m"
                  checked={method === "PayPal"}
                  onChange={() => setMethod("PayPal")}
                />
                <div className="pm__methodLabel">
                  <div className="pm__methodIcon">✉️</div>
                  <div>
                    <div className="pm__methodName">PayPal</div>
                    <div className="pm__methodSmall">Paga con tu correo</div>
                  </div>
                </div>
              </label>
            </div>

            <div className="pm__methodForm">
              {method === "PayPal" ? (
                <label className="pm__field">
                  <span className="pm__fieldLabel">Correo electrónico</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    aria-label="Correo PayPal"
                  />
                </label>
              ) : (
                <label className="pm__field">
                  <span className="pm__fieldLabel">Número de teléfono</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="Ej: 981550710"
                    aria-label="Número de teléfono"
                  />
                  <small className="pm__fieldHint">
                    Ingresa sólo dígitos, sin espacios ni símbolos
                  </small>
                </label>
              )}
            </div>

            <div className="pm__actions">
              <button className="pm__cancel" onClick={onClose} disabled={isLoading}>
                Cancelar
              </button>
              <button className="pm__pay" onClick={handlePay} disabled={isLoading}>
                {isLoading ? "Procesando..." : `Pagar con ${method}`}
              </button>
            </div>

            <p className="pm__hint">
              Esto sólo simula una transacción: no se hacen cargos reales.
            </p>
          </>
        ) : (
          <div className="pm__receiptWrap">
            <div className="pm__receiptHeader">¡Pago exitoso!</div>
            <div className="pm__receiptAmount">
              S/ <span className="pm__receiptAmountVal">{amount.toFixed(2)}</span>
            </div>

            <div className="pm__receiptCard">
              <div className="pm__receiptRow">
                <div className="pm__receiptLabel">Enviado a:</div>
                <div className="pm__receiptValue">Tu cuenta · {phone || email || "—"}</div>
              </div>

              <div className="pm__receiptRow">
                <div className="pm__receiptLabel">Destino:</div>
                <div className="pm__receiptValue">{destinationName}</div>
              </div>

              <div className="pm__receiptRow">
                <div className="pm__receiptLabel">Comisión:</div>
                <div className="pm__receiptValue">
                  <span className="pm__badgeFree">GRATIS</span>
                </div>
              </div>

              <div className="pm__receiptRow">
                <div className="pm__receiptLabel">Fecha y hora:</div>
                <div className="pm__receiptValue">{timestamp}</div>
              </div>

              <div className="pm__receiptRow">
                <div className="pm__receiptLabel">Código de operación:</div>
                <div className="pm__receiptValue">{operationCode}</div>
              </div>
            </div>

            <div className="pm__actions pm__actions--center">
              <button
                className="pm__send"
                onClick={() => alert("Constancia enviada (simulado).")}
              >
                Enviar constancia
              </button>
              <button className="pm__back" onClick={closeAll}>
                Volver
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
