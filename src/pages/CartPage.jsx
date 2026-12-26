import "./CartPage.css";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt="" />

              <div>
                <h3>{item.name}</h3>
                <p>Size: {item.size}</p>
                <p>Qty: {item.qty}</p>
                <p>₹ {item.price}</p>
              </div>

              <button onClick={() => removeFromCart(item.id, item.size)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₹ {total}</h2>
        </>
      )}
    </div>
  );
}