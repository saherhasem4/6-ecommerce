import dayjs from "dayjs";
import { formatCurrency } from "./utils/formatCurrency";
import axios from "axios";
import { useProject } from "./contexts/ProjectProvider";

export default function DeliveryOption({ cartItem, deliveryOption }) {
  const { getCart, getPaymentSummary } = useProject();
  const deliveryDate = dayjs()
    .add(deliveryOption.deliveryDays, "days")
    .format("dddd, MMMM, D");
  const deliveryPrice =
    deliveryOption.priceCents == 0
      ? "FREE"
      : `$${formatCurrency(deliveryOption.priceCents)} -`;
  async function updateDeliveryOption() {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      deliveryOptionId: deliveryOption.id,
    });
    await getCart();
    await getPaymentSummary();
  }
  return (
    <div className="delivery-option" onClick={updateDeliveryOption}>
      <input
        type="radio"
        checked={deliveryOption.id == cartItem.deliveryOptionId}
        className="delivery-option-input"
        name={`delivery-option-${cartItem.productId}`}
        onChange={() => {}}
      />
      <div>
        <div className="delivery-option-date">{deliveryDate}</div>
        <div className="delivery-option-price">{deliveryPrice} Shipping</div>
      </div>
    </div>
  );
}
