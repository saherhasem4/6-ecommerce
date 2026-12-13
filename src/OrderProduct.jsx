import dayjs from "dayjs";
import { Link } from "react-router";
import { useProject } from "./contexts/ProjectProvider";

export default function OrderProduct({ orderProduct }) {
  const { products } = useProject();
  const matchedProduct = products.find(
    (product) => product.id === orderProduct.productId,
  );
  const arrivingDate = dayjs(orderProduct.estimatedDeliveryTimeMs).format(
    "MMMM D",
  );
  return (
    <>
      <div className="product-image-container">
        <img src={matchedProduct.image} />
      </div>

      <div className="product-details">
        <div className="product-name">{matchedProduct.name}</div>
        <div className="product-delivery-date">Arriving on: {arrivingDate}</div>
        <div className="product-quantity">
          Quantity: {orderProduct.quantity}
        </div>
        <button className="buy-again-button button-primary">
          <img className="buy-again-icon" src="images/icons/buy-again.png" />
          <span className="buy-again-message">Add to Cart</span>
        </button>
      </div>

      <div className="product-actions">
        <Link to={`/tracking/${orderProduct.productId}`} state={orderProduct}>
          <button className="track-package-button button-secondary">
            Track package
          </button>
        </Link>
      </div>
    </>
  );
}
