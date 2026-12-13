import { Route, Routes } from "react-router";
import "./App.css";
import MainPage from "./pages/MainPage";
import CheckoutPage from "./pages/CheckoutPage";
import Orders from "./pages/Orders";
import Tracking from "./pages/Tracking";
import { ProjectProvider } from "./contexts/ProjectProvider";

function App() {
  return (
    <>
      <ProjectProvider>
        <Routes>
          <Route index element={<MainPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/tracking/:productId" element={<Tracking />} />
        </Routes>
      </ProjectProvider>
    </>
  );
}

export default App;
