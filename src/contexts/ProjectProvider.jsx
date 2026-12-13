import axios from "axios";
import { createContext, use, useContext, useEffect, useState } from "react";

const ProjectContext = createContext({});

export const ProjectProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState({});
  async function getProducts() {
    const response = await axios.get("/api/products");

    setProducts(response.data);
  }
  async function getCart() {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  }
  async function getDeliveryOptions() {
    const response = await axios.get("/api/delivery-options");
    setDeliveryOptions(response.data);
  }
  async function getOrders() {
    const response = await axios.get("/api/orders");
    setOrders(response.data);
  }
  async function getPaymentSummary() {
    const response = await axios.get("/api/payment-summary");
    setPaymentSummary(response.data);
  }
  useEffect(() => {
    getProducts();
    getCart();
    getDeliveryOptions();
    getOrders();
    getPaymentSummary();
  }, []);
  return (
    <ProjectContext.Provider
      value={{
        products,
        cart,
        getCart,
        deliveryOptions,
        orders,
        getOrders,
        paymentSummary,
        getPaymentSummary,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  return useContext(ProjectContext);
};
