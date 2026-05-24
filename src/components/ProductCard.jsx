import React, { useState } from "react";

const ProductCard = ({ product }) => {
  const [hover, setHover] = useState(false);
  const [cartHover, setCartHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setCartHover(false);
      }}
      style={{
        border: hover ? "1px solid #ff9633" : "1px solid #e5e5e5",
        borderRadius: "14px",
        padding: "10px",
        background: "#fff",
        position: "relative",
        height: "100%",
        cursor: "pointer",
        overflow: "hidden",
        transition: "all 0.35s ease",
        transform: hover ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hover
          ? "0 14px 30px rgba(255, 150, 51, 0.28)"
          : "0 4px 14px rgba(0,0,0,0.08)",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          background: "linear-gradient(135deg, #ff4d4d, #ff9633)",
          color: "#fff",
          fontSize: "12px",
          fontWeight: "800",
          padding: "5px 12px",
          borderRadius: "20px",
          zIndex: 2,
          boxShadow: "0 4px 10px rgba(255,77,77,0.35)",
          letterSpacing: "0.3px",
        }}
      >
        🔥 Hot Deal
      </span>

      <div
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          background: "#fff7ef",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "clamp(110px, 13vw, 250px)",
            objectFit: "cover",
            transition: "transform 0.45s ease",
            transform: hover ? "scale(1.12)" : "scale(1)",
          }}
        />
      </div>

      <h6
        style={{
          margin: "12px 0 4px",
          fontSize: "15px",
          fontWeight: "800",
          color: hover ? "#ff9633" : "#222",
          transition: "0.3s",
        }}
      >
        {product.name}
      </h6>

      <div
        style={{
          color: "#00b833",
          fontSize: "13px",
          letterSpacing: "1px",
          marginBottom: "4px",
        }}
      >
        ★★★★★
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "center",
          fontSize: "14px",
          marginBottom: "8px",
        }}
      >
        <span
          style={{
            color: "#00b833",
            fontWeight: "700",
            background: "#eaffef",
            padding: "2px 6px",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          ↓ 10%
        </span>

        <del style={{ color: "#999" }}>{product.oldPrice}</del>

        <b style={{ color: "#00b833", fontSize: "16px" }}>
          ₹{product.price}
        </b>
      </div>

      <div
        className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2"
        style={{ fontSize: "12px" }}
      >
        <small
          style={{
            color: "#666",
            fontWeight: "600",
          }}
        >
          🚚 Free Delivery
        </small>

        <button
          onMouseEnter={() => setCartHover(true)}
          onMouseLeave={() => setCartHover(false)}
          style={{
            border: "none",
            background: cartHover ? "#222" : "#ff9633",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "700",
            padding: "7px 13px",
            borderRadius: "20px",
            transition: "0.3s",
            boxShadow: cartHover
              ? "0 4px 12px rgba(0,0,0,0.25)"
              : "0 4px 12px rgba(255,150,51,0.35)",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;