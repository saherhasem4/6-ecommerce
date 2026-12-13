import "./Orders.css";
import MainHeader from "../MainHeader";
import { useProject } from "../contexts/ProjectProvider";
import Order from "../Order";

export default function Orders() {
  const { orders } = useProject();
  const ordersContent = orders.map((order) => (
    <Order key={order.id} order={order} />
  ));
  return (
    <>
      <title>Orders</title>
      <MainHeader />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">{ordersContent}</div>
      </div>
    </>
  );
}
