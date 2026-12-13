import { useRef, useState } from "react";
import { formatCurrency } from "./utils/formatCurrency";
import axios from "axios";
import { useProject } from "./contexts/ProjectProvider";

export default function Product({ product }) {
  const { getCart, getPaymentSummary } = useProject();
  const [theQuantity, setTheQuantity] = useState("1");
  const added = useRef();
  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">{product.name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`}
        />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">${formatCurrency(product.priceCents)}</div>

      <div className="product-quantity-container">
        <select
          value={theQuantity}
          onChange={(e) => {
            setTheQuantity(e.target.value);
          }}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div className="added-to-cart" ref={added}>
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button
        className="add-to-cart-button button-primary"
        onClick={() => {
          const productId = product.id;
          const quantity = Number(theQuantity);
          axios.post("/api/cart-items", {
            productId,
            quantity,
          });
          getCart();
          getPaymentSummary();
          setTheQuantity("1");
          const addedBtn = added.current;
          addedBtn.style.opacity = 1;
          setTimeout(() => {
            addedBtn.style.opacity = 0;
          }, 1000);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
