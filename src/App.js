import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductListing from "./components/ProductListing";
import SpecialSale from "./components/SpecialSale";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div style={{ fontFamily: "Arial, Helvetica, sans-serif", background: "#fff" }}>
      <Header />
      <Hero />
      <Categories />
      <ProductListing />
      <SpecialSale />
      <Footer />
    </div>
  );
};

export default App;