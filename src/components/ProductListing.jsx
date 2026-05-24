import React from "react";
import { products } from "../data";
import ProductCard from "./ProductCard";

const ProductListing = () => {
  return (
    <section className="container mt-4">
      <h4
        style={{
          fontSize: "21px",
          fontWeight: "800",
          marginBottom: "15px",
        }}
      >
        Our Popular Products
      </h4>

      <div className="row g-3">
        {products.map((product, index) => (
          <div className="col-6 col-md-4 col-lg" key={index}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductListing;