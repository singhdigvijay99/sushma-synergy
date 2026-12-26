import "./CollectionPage.css";
import { useParams, useNavigate } from "react-router-dom";
import { fashionData } from "../data/fashionData";
import { useCart } from "../context/CartContext"; // ✅ ADD THIS
import toast from "react-hot-toast"; 
import { flyToCart } from "../utils/flyToCart";

export default function CollectionPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ ADD THIS

  const products = fashionData[category] || [];

  const handleAddToCart = (item, e) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`);
    flyToCart(e.target);
  };
  

  return (
    <div className="collection-page">

      {/* HEADER */}
      <div className="collection-header">
        <h1>{category?.toUpperCase()}</h1>
        <p>Explore premium designs crafted for elegance.</p>
      </div>

      {/* GRID */}
      <div className="collection-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">

            <div
              className="product-image"
              onClick={() => navigate(`/product/${category}/${item.id}`)}
            >
              <img src={item.image} alt={item.name} />
            </div>

            <div className="product-info">
              <h3>{item.name}</h3>
              <p className="product-price">₹ {item.price}</p>

              {/* ✅ FIXED BUTTON */}
              <button
                 className="add-btn"
                 onClick={(e) => {
                   handleAddToCart(item, e);
                 }}
              >
                Add to Cart
             </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}