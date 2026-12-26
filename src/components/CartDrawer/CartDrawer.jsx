import "./CartDrawer.css";
import { useCart } from "../../context/CartContext";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, total, removeFromCart } = useCart();

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`drawer-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      {/* DRAWER */}
      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
        
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* CART ITEMS */}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <p className="empty">Your cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="drawer-item">
                <img src={item.image} alt={item.name} />

                <div className="drawer-info">
                  <h4>{item.name}</h4>
                  <p>Size: {item.size}</p>
                  <p>Qty: {item.qty}</p>
                  <p>₹ {item.price * item.qty}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeFromCart(item.id, item.size)
                  }
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="drawer-footer">
          <h3>Total: ₹ {total}</h3>
          <button className="checkout-btn">Checkout</button>
        </div>

      </div>
    </>
  );
}