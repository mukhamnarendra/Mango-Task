import React, { useState } from "react";
import { categories, mangoImages } from "../data";

const titleStyle = {
  fontSize: "21px",
  fontWeight: "800",
  marginBottom: "15px",
};

const Categories = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [mangoHover, setMangoHover] = useState(null);

  return (
    <>
      {/* PRODUCTS SECTION */}

      <section className="container mt-4">
        <h4 style={titleStyle}>Our Products</h4>

        <div className="row g-3">
          {categories.map((item, index) => (
            <div className="col-6 col-md-4 col-lg" key={index}>
              <div
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  overflow: "hidden",
                  textAlign: "center",
                  height: "100%",
                  background: "#fff",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                  transform:
                    hoverIndex === index
                      ? "translateY(-8px) scale(1.02)"
                      : "translateY(0px)",
                  boxShadow:
                    hoverIndex === index
                      ? "0 10px 25px rgba(255,150,51,0.35)"
                      : "0 3px 10px rgba(0,0,0,0.08)",
                }}
              >
                <div
                  style={{
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "clamp(95px, 13vw, 250px)",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                      transform:
                        hoverIndex === index
                          ? "scale(1.12)"
                          : "scale(1)",
                    }}
                  />
                </div>

                <h5
                  style={{
                    margin: 0,
                    padding: "12px",
                    fontSize: "17px",
                    fontWeight: "800",
                    color:
                      hoverIndex === index ? "#ff9633" : "#222",
                    transition: "0.3s",
                  }}
                >
                  {item.title}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MANGO SECTION */}

      <section className="container mt-5">
        <h4 style={titleStyle}>Mangos</h4>

        <div className="row g-4">
          {mangoImages.map((image, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <div
                onMouseEnter={() => setMangoHover(index)}
                onMouseLeave={() => setMangoHover(null)}
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                  transform:
                    mangoHover === index
                      ? "translateY(-8px) scale(1.03)"
                      : "translateY(0px)",
                  boxShadow:
                    mangoHover === index
                      ? "0 12px 28px rgba(255,150,51,0.35)"
                      : "0 4px 12px rgba(0,0,0,0.15)",
                }}
              >
                <div
                  style={{
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={image}
                    alt="Mango"
                    style={{
                      width: "100%",
                      height: "clamp(105px, 15vw, 250px)",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                      transform:
                        mangoHover === index
                          ? "scale(1.12)"
                          : "scale(1)",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Categories;