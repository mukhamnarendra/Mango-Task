import React, { useEffect, useState } from "react";

const Hero = () => {
  const [location, setLocation] = useState("Detecting location...");
  const [search, setSearch] = useState("");

  const items = [
    "Mango",
    "Apple",
    "Banana",
    "Orange",
    "Pineapple",
    "Cashews",
    "Almond",
    "Pistachio",
    "Dates",
    "Turmeric",
    "Pickles",
    "Spices",
  ];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const getLocation = async () => {
      if (!navigator.geolocation) {
        setLocation("Geolocation not supported");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );

            const data = await response.json();
            const address = data.address || {};

            const area =
              address.suburb ||
              address.neighbourhood ||
              address.village ||
              address.town ||
              address.city ||
              "Current Area";

            const city =
              address.city ||
              address.state_district ||
              address.state ||
              "";

            setLocation(`${area}${city ? `, ${city}` : ""}`);
          } catch (error) {
            setLocation("Unable to fetch location");
          }
        },
        () => {
          setLocation("Location permission denied");
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    };

    getLocation();
  }, []);

  return (
    <>
      <section
        style={{
          width: "100%",
          height: "clamp(100px, 30vw, 350px)",
          backgroundImage:
            "url('https://static.vecteezy.com/system/resources/previews/039/629/893/non_2x/ai-generated-fresh-ripe-fruit-slice-on-wooden-table-healthy-snack-generated-by-ai-free-photo.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          marginTop: "20px",
        }}
      />

      <section className="container mt-4">
        <div className="row justify-content-center align-items-center g-3">
          <div className="col-12 col-lg-4">
            <div
              style={{
                border: "1px solid #ff9633",
                borderRadius: "6px",
                padding: "10px 20px",
                background: "#fff",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              }}
            >
              <h6
                style={{
                  fontWeight: "800",
                  marginBottom: "3px",
                  color: "#222",
                }}
              >
                Delivery In 10 Minutes
              </h6>

              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: "#666",
                  fontWeight: "500",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                📍 {location}
              </p>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div style={{ position: "relative", width: "100%" }}>
              <div
                style={{
                  height: "42px",
                  border: "1px solid #ff9633",
                  borderRadius: "5px",
                  display: "flex",
                  overflow: "hidden",
                }}
              >
                <input
                  type="text"
                  placeholder="Type to search anything..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    background: "#ff9633",
                    color: "#fff",
                    padding: "0 18px",
                    fontSize: "14px",
                    minWidth: 0,
                  }}
                />

                <button
                  style={{
                    border: "none",
                    background: "#fff",
                    color: "#ff9633",
                    padding: "0 22px",
                    fontWeight: "700",
                    whiteSpace: "nowrap",
                  }}
                >
                  Search
                </button>
              </div>

              {search && filteredItems.length > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "48px",
                    left: 0,
                    width: "100%",
                    background: "#fff",
                    borderRadius: "8px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                    zIndex: 999,
                    overflow: "hidden",
                  }}
                >
                  {filteredItems.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setSearch(item)}
                      style={{
                        padding: "12px 15px",
                        cursor: "pointer",
                        borderBottom:
                          index !== filteredItems.length - 1
                            ? "1px solid #eee"
                            : "none",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#fff5eb")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "#fff")
                      }
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}

              {search && filteredItems.length === 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "48px",
                    left: 0,
                    width: "100%",
                    background: "#fff",
                    borderRadius: "8px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                    zIndex: 999,
                    padding: "12px 15px",
                    fontSize: "14px",
                    color: "#777",
                  }}
                >
                  No item found
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;