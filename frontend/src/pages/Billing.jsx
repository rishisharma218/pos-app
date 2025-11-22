import { useState } from "react";
import QRCode from "react-qr-code";

const SHOP_NAME = "My Shop";
const UPI_ID = "yourupiid@bank"; // change this

export default function Billing() {
  // Dummy cart; replace with real cart logic later
  const [cart] = useState([
    { id: 1, name: "Item A", qty: 2, price: 100 },
    { id: 2, name: "Item B", qty: 1, price: 250 },
  ]);
  const [billNumber] = useState("BILL-1001");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [customerPhone, setCustomerPhone] = useState("");
  const [showUPIQR, setShowUPIQR] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  // --- PRINT RECEIPT ---
  const handlePrint = () => {
    window.print(); // CSS will make only #receipt print
  };

  // --- WHATSAPP BILL ---
  const handleWhatsApp = () => {
    if (!customerPhone) {
      alert("Enter customer phone (with country code, e.g. 91XXXXXXXXXX)");
      return;
    }

    const lines = cart
      .map(
        (item) =>
          `${item.name} x${item.qty} = ₹${(item.qty * item.price).toFixed(2)}`
      )
      .join("\n");

    const message = `Thank you for shopping at ${SHOP_NAME}
Bill No: ${billNumber}
Payment: ${paymentMethod}
Items:
${lines}

Total: ₹${total.toFixed(2)}`;

    const url = `https://wa.me/${customerPhone}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  // --- UPI INTENT URL ---
  const buildUPIUrl = () => {
    return `upi://pay?pa=${encodeURIComponent(
      UPI_ID
    )}&pn=${encodeURIComponent(SHOP_NAME)}&am=${encodeURIComponent(
      total.toFixed(2)
    )}&cu=INR&tn=${encodeURIComponent("Bill " + billNumber)}`;
  };

  const handleUPIApp = () => {
    const upiUrl = buildUPIUrl();
    // On mobile, this should open UPI app
    window.location.href = upiUrl;
  };

  const handleUPIQR = () => {
    setShowUPIQR(true);
  };

  return (
    <div>
      <h1>Billing</h1>

      {/* Simple cart preview */}
      <section style={{ marginBottom: 20 }}>
        <h2>Cart</h2>
        <table border="1" cellPadding="4">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Line Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
                <td>₹{(item.qty * item.price).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 10, fontWeight: "bold" }}>
          Total: ₹{total.toFixed(2)}
        </div>
      </section>

      {/* Payment + customer info */}
      <section style={{ marginBottom: 20 }}>
        <h2>Payment</h2>
        <div style={{ marginBottom: 10 }}>
          <label>Payment method: </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="CASH">Cash</option>
            <option value="CARD">Card</option>
            <option value="UPI">UPI</option>
          </select>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Customer WhatsApp Number: </label>
          <input
            type="tel"
            placeholder="91XXXXXXXXXX"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
          />
        </div>
      </section>

      {/* Action buttons */}
      <section style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={handlePrint}>Print Receipt</button>
        <button onClick={handleWhatsApp}>Send WhatsApp Bill</button>
        <button onClick={handleUPIApp}>UPI Pay (Open App)</button>
        <button onClick={handleUPIQR}>Show UPI QR</button>
      </section>

      {/* Hidden receipt area – used for printing */}
      <div id="receipt" style={{ fontSize: "12px", marginTop: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <strong>{SHOP_NAME}</strong>
          <div>Bill No: {billNumber}</div>
        </div>
        <hr />
        {cart.map((item) => (
          <div
            key={item.id}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            <span>
              {item.name} x{item.qty}
            </span>
            <span>₹{(item.qty * item.price).toFixed(2)}</span>
          </div>
        ))}
        <hr />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <strong>Total</strong>
          <strong>₹{total.toFixed(2)}</strong>
        </div>
        <div>Payment: {paymentMethod}</div>
        <div style={{ textAlign: "center", marginTop: 8 }}>Thank you!</div>
      </div>

      {/* Simple modal for UPI QR */}
      {showUPIQR && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowUPIQR(false)}
        >
          <div
            style={{ background: "#fff", padding: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Scan to Pay (UPI)</h3>
            <QRCode value={buildUPIUrl()} size={180} />
            <div style={{ marginTop: 10 }}>Amount: ₹{total.toFixed(2)}</div>
            <button style={{ marginTop: 10 }} onClick={() => setShowUPIQR(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
