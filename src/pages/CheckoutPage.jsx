import CheckoutHeader from "../CheckoutHeader";
import "./CheckoutPage.css";
import { useProject } from "../contexts/ProjectProvider";
import CartItem from "../CartItem";
import PaymentSummary from "../PaymentSummary";

export default function CheckoutPage() {
  const { cart } = useProject();
  const content = cart.map((cartItem) => (
    <CartItem key={cartItem.productId} cartItem={cartItem} />
  ));
  return (
    <>
      <title>Checkout</title>
      <CheckoutHeader />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <div className="order-summary">{content}</div>

          {<PaymentSummary/>}
        </div>
      </div>
    </>
  );
}
