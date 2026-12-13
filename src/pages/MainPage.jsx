import MainHeader from "../MainHeader";
import "./MainPage.css";
import Product from "../Product";
import { useProject } from "../contexts/ProjectProvider";

export default function MainPage() {
  const { products} = useProject();
  const content = products.map((product) => (
    <Product key={product.id} product={product} />
  ));
  return (
    <>
      <title>Ecommerce Project</title>
      <MainHeader />
      <div className="home-page">
        <div className="products-grid">{content}</div>
      </div>
    </>
  );
}
