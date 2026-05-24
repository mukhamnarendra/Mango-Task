import React from "react";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const menu = ["Home", "Categories", "Product", "Sales", "Special Kits", "Deliveries"];

  return (
    <footer
      style={{
        marginTop: "30px",
        padding: "35px 0",
        background: "#ff9633",
        color: "#fff",
      }}
    >
      <div className="container">
        <div className="row gy-4 align-items-start text-center text-md-start">
          <div className="col-md-4">
            <h4 style={{ fontWeight: "800" }}>Business Logo</h4>

            <div
              style={{
                display: "flex",
                gap: "25px",
                fontSize: "24px",
                marginTop: "15px",
                justifyContent: "center",
              }}
              className="justify-content-md-start"
            >
              <FaFacebook />
              <FaInstagram />
              <FaYoutube />
              <FaTwitter />
            </div>
          </div>

          <div className="col-6 col-md-2">
            {menu.map((item) => (
              <p
                key={item}
                style={{
                  margin: "2px 0",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                {item}
              </p>
            ))}
          </div>

          <div className="col-6 col-md-2">
            {menu.map((item) => (
              <p
                key={item}
                style={{
                  margin: "2px 0",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                {item}
              </p>
            ))}
          </div>

          <div className="col-md-4">
            <p style={{ fontWeight: "700", marginBottom: "8px" }}>
              Get the freshest New
            </p>

            <input
              type="email"
              placeholder="Enter Your E-Mail Id...."
              style={{
                width: "100%",
                border: "1px solid #fff",
                background: "transparent",
                color: "#fff",
                borderRadius: "4px",
                padding: "6px 12px",
                outline: "none",
              }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;