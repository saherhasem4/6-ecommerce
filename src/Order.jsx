import dayjs from "dayjs";
import { formatCurrency } from "./utils/formatCurrency";
import OrderProduct from "./OrderProduct";

export default function Order({ order }) {
  const orderProductsContent = order.products.map((orderProduct) => (
    <OrderProduct key={orderProduct.productId} orderProduct={orderProduct} />
  ));
  const orderPlaced = dayjs(order.createdAt).format("MMMM D");
  return (
    <div className="order-container">
      <div className="order-header">
        <div className="order-header-left-section">
          <div className="order-date">
            <div className="order-header-label">Order Placed:</div>
            <div>{orderPlaced}</div>
          </div>
          <div className="order-total">
            <div className="order-header-label">Total:</div>
            <div>${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div className="order-header-right-section">
          <div className="order-header-label">Order ID:</div>
          <div>{order.id}</div>
        </div>
      </div>

      <div className="order-details-grid">{orderProductsContent}</div>
    </div>
  );
}
