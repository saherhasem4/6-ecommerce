import { useNavigate } from "react-router";
import { useProject } from "./contexts/ProjectProvider";
import { formatCurrency } from "./utils/formatCurrency";
import axios from "axios";

export default function PaymentSummary() {
  const { paymentSummary, getCart, getPaymentSummary, getOrders } =
    useProject();
  const navigate = useNavigate();
  async function placeOrder() {
    await axios.post("/api/orders");
    await getCart();
    await getPaymentSummary();
    getOrders();
    navigate("/orders");
  }
  return (
    <div className="payment-summary">
      <div className="payment-summary-title">Payment Summary</div>

      <div className="payment-summary-row">
        <div>Items ({paymentSummary.totalItems}):</div>
        <div className="payment-summary-money">
          ${formatCurrency(paymentSummary.productCostCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div className="payment-summary-money">
          ${formatCurrency(paymentSummary.shippingCostCents)}
        </div>
      </div>

      <div className="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div className="payment-summary-money">
          ${formatCurrency(paymentSummary.totalCostBeforeTaxCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div className="payment-summary-money">
          ${formatCurrency(paymentSummary.taxCents)}
        </div>
      </div>

      <div className="payment-summary-row total-row">
        <div>Order total:</div>
        <div className="payment-summary-money">
          ${formatCurrency(paymentSummary.totalCostCents)}
        </div>
      </div>

      <button
        className="place-order-button button-primary"
        onClick={placeOrder}
      >
        Place your order
      </button>
    </div>
  );
}
