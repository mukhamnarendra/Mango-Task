import React, { useState } from "react";

const SpecialSale = () => {
  const [hover, setHover] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  return (
    <section className="container mt-5">
      <div
        className="d-flex justify-content-between align-items-center mb-4"
        style={{ gap: "12px" }}
      >
        <div>
          <h4
            style={{
              fontSize: "22px",
              fontWeight: "900",
              marginBottom: "4px",
              color: "#222",
            }}
          >
            Special Sale
          </h4>

          <p
            style={{
              margin: 0,
              fontSize: "14px",
              color: "#777",
              fontWeight: "500",
            }}
          >
            Fresh mango kits delivered quickly to your doorstep
          </p>
        </div>

        <span
          style={{
            background: "#fff3e6",
            color: "#ff7a00",
            padding: "7px 14px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "800",
            whiteSpace: "nowrap",
          }}
        >
          Limited Offer
        </span>
      </div>

      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false);
          setBtnHover(false);
        }}
        className="row align-items-center g-4"
        style={{
          border: "1px solid rgba(255,150,51,0.35)",
          borderRadius: "22px",
          padding: "18px",
          background:
            "linear-gradient(135deg, #fff7ef 0%, #ffffff 45%, #fff0df 100%)",
          boxShadow: hover
            ? "0 18px 45px rgba(255,150,51,0.28)"
            : "0 8px 25px rgba(0,0,0,0.08)",
          transform: hover ? "translateY(-6px)" : "translateY(0)",
          transition: "all 0.35s ease",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "160px",
            height: "160px",
            background: "rgba(255,150,51,0.12)",
            borderRadius: "50%",
            right: "-50px",
            top: "-50px",
          }}
        />

        <div className="col-md-7">
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "18px",
            }}
          >
            <img
              src="https://th.bing.com/th/id/OIP.ZyGrxDzBQ6KKgOA2pL4-4QHaEK?w=296&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
              alt="Mango sale"
              style={{
                width: "100%",
                height: "clamp(190px, 26vw, 320px)",
                objectFit: "cover",
                borderRadius: "18px",
                transform: hover ? "scale(1.06)" : "scale(1)",
                transition: "0.45s ease",
              }}
            />

            <span
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                background: "linear-gradient(135deg, #ff4d4d, #ff9633)",
                color: "#fff",
                fontSize: "13px",
                fontWeight: "900",
                padding: "7px 14px",
                borderRadius: "20px",
                boxShadow: "0 5px 14px rgba(255,77,77,0.35)",
              }}
            >
              🔥 20% OFF
            </span>

            <span
              style={{
                position: "absolute",
                bottom: "14px",
                left: "14px",
                background: "rgba(255,255,255,0.95)",
                color: "#222",
                fontSize: "13px",
                fontWeight: "800",
                padding: "7px 13px",
                borderRadius: "20px",
              }}
            >
              🚚 Delivery in 10 mins
            </span>
          </div>
        </div>

        <div className="col-md-5">
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "22px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              position: "relative",
              zIndex: 2,
              textAlign: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                background: "#eaffef",
                color: "#00a63f",
                fontSize: "12px",
                fontWeight: "800",
                padding: "5px 12px",
                borderRadius: "20px",
                marginBottom: "10px",
              }}
            >
              Best Seller
            </span>

            <h4
              style={{
                fontWeight: "900",
                marginBottom: "8px",
                color: "#222",
              }}
            >
              Mango Special Kit
            </h4>

            <p
              style={{
                color: "#777",
                fontSize: "14px",
                marginBottom: "12px",
              }}
            >
              Premium fresh mangoes packed with care for family orders.
            </p>

            <img
              src="https://tse3.mm.bing.net/th/id/OIP.tfZ446QPGJx9fmEbqKZwBwHaHR?pid=ImgDet&w=181&h=178&c=7&dpr=1.5&o=7&rm=3"
              alt="Mango Special Kit"
              style={{
                width: "65%",
                maxHeight: "170px",
                objectFit: "contain",
                marginBottom: "12px",
                transform: hover ? "scale(1.08)" : "scale(1)",
                transition: "0.4s ease",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  color: "#999",
                  fontWeight: "700",
                  textDecoration: "line-through",
                }}
              >
                ₹599
              </span>

              <span
                style={{
                  color: "#00a63f",
                  fontWeight: "900",
                  fontSize: "22px",
                }}
              >
                ₹399
              </span>
            </div>

            <button
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              style={{
                width: "100%",
                border: "none",
                background: btnHover ? "#222" : "#ff9633",
                color: "#fff",
                padding: "11px 18px",
                borderRadius: "24px",
                fontSize: "14px",
                fontWeight: "900",
                transition: "0.3s",
                boxShadow: btnHover
                  ? "0 6px 16px rgba(0,0,0,0.25)"
                  : "0 6px 16px rgba(255,150,51,0.35)",
              }}
            >
              Add Kit to Cart
            </button>

            <p
              style={{
                margin: "10px 0 0",
                color: "#777",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              ⭐ 4.8 rating • 1k+ orders this week
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialSale;