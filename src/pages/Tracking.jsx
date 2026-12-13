import { useLocation, useParams } from "react-router";
import MainHeader from "../MainHeader";
import "./Tracking.css";
import { useProject } from "../contexts/ProjectProvider";
import { Link } from "react-router";
import dayjs from "dayjs";

export default function Tacking() {
  const { productId } = useParams();
  const { products } = useProject();
  const { state } = useLocation();
  const arrivingDate = dayjs(state.estimatedDeliveryTimeMs).format(
    "dddd, MMMM D",
  );
  const matchedProduct = products.find((product) => product.id === productId);
  if (matchedProduct) {
    return (
      <>
        <title>Tracking</title>
        <MainHeader />
        <div className="tracking-page">
          <div className="order-tracking">
            <Link to="/orders" className="back-to-orders-link link-primary">
              View all orders
            </Link>

            <div className="delivery-date">Arriving on: {arrivingDate}</div>

            <div className="product-info">{matchedProduct.name}</div>

            <div className="product-info">Quantity: {state.quantity}</div>

            <img className="product-image" src={`/${matchedProduct.image}`} />

            <div className="progress-labels-container">
              <div className="progress-label">Preparing</div>
              <div className="progress-label current-status">Shipped</div>
              <div className="progress-label">Delivered</div>
            </div>

            <div className="progress-bar-container">
              <div className="progress-bar"></div>
            </div>
          </div>
        </div>
      </>
    );
  } else {
    return <></>;
  }
}
