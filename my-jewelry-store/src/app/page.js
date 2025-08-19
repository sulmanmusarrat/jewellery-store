// app/page.js
import Hero from "./components/Hero";
import ProductsClient from "./components/ProductsClient";

export default function Home() {
  return (
    <div className="page">
      <Hero />
      <ProductsClient />
    </div>
  );
}
