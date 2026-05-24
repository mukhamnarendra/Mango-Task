import React from "react";
import { FaHeart, FaShoppingCart, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        backgroundColor: "#ff9633",
        minHeight: "48px",
      }}
    >
      <div className="container-fluid px-4">
        <a
          className="navbar-brand"
          href="/"
          style={{
            color: "#fff",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          Business Logo
        </a>

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-5 text-center">
            {["Home", "About", "Product"].map((item) => (
              <li className="nav-item" key={item}>
                <a
                  className="nav-link"
                  href="/"
                  style={{
                    color: "#fff",
                    fontWeight: "600",
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div
            style={{
              display: "flex",
              gap: "25px",
              color: "#fff",
              fontSize: "20px",
              justifyContent: "center",
            }}
          >
            <FaHeart />
            <FaShoppingCart />
            <FaUserCircle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;