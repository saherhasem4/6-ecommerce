import axios from "axios";
import { useProject } from "./contexts/ProjectProvider";
import DeliveryOption from "./DeliveryOption";
import { formatCurrency } from "./utils/formatCurrency";
import { useState } from "react";

export default function CartItem({ cartItem }) {
  const { deliveryOptions, getCart, getPaymentSummary } = useProject();
  const [isUpdating, setIsUpdating] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const deliveryOptionsContent = deliveryOptions.map((deliveryOption) => (
    <DeliveryOption
      key={deliveryOption.id}
      cartItem={cartItem}
      deliveryOption={deliveryOption}
    />
  ));
  async function updateQuantity() {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: Number(quantity),
    });
    await getCart();
    getPaymentSummary();
    setIsUpdating(false);
  }
  return (
    <div className="cart-item-container">
      <div className="delivery-date">Delivery date: Tuesday, June 21</div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            ${formatCurrency(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:{" "}
              {isUpdating ? (
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={quantity}
                  style={{ width: "30px" }}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              ) : (
                <span className="quantity-label">{cartItem.quantity}</span>
              )}
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={() => {
                isUpdating ? updateQuantity() : setIsUpdating(true);
              }}
            >
              {isUpdating ? "Save" : "Update"}
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={() => {
                axios.delete(`/api/cart-items/${cartItem.product.id}`);
                getCart();
                getPaymentSummary();
              }}
            >
              Delete
            </span>
          </div>
        </div>

        <div className="delivery-options">
          <div className="delivery-options-title">
            Choose a delivery option:
          </div>

          {deliveryOptionsContent}
        </div>
      </div>
    </div>
  );
}
