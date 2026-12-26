import "./ProductPage.css";
import { useParams } from "react-router-dom";
import { fashionData } from "../data/fashionData";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function ProductPage() {
  const { category, id } = useParams();
  const { addToCart } = useCart();

  const product = fashionData[category]?.find(
    (item) => item.id === parseInt(id)
  );

  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-page">

      {/* LEFT IMAGE */}
      <div className="product-left">
        <img src={product.image} alt={product.name} />
      </div>

      {/* RIGHT DETAILS */}
      <div className="product-right">
        <h1>{product.name}</h1>

        <p className="price">₹ {product.price}</p>

        <p className="desc">
          Crafted with premium fabric and modern elegance.
          Designed for luxury occasions and timeless style.
        </p>

        {/* SIZE */}
        <div className="sizes">
          <p>Select Size</p>
          <div className="size-options">
            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                className={size === s ? "active" : ""}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* QUANTITY */}
        <div className="quantity">
          <p>Quantity</p>
          <div className="qty-box">
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
        </div>

        {/* CTA */}
        <button
          className="add-cart"
          onClick={() => {
            addToCart(product, qty, size);
            toast.success(`${product.name} added to cart`);
         }}
       >
        Add to Cart
       </button>

      </div>

    </div>
  );
}
