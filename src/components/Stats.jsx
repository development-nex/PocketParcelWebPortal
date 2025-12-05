import React from "react";

const Stats = () => {
  return (
    <section
      className="py-8"
      style={{
        background: "linear-gradient(135deg, #f04f23 0%, #2156a7 100%)",
      }}
    >
      <div className="container">
        <div className="row g-4 align-items-center justify-content-center">
          <div className="col-md-6 col-lg-3">
            <div
              className="card stat-card border-0 rounded-4 p-6 text-center h-100 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #fff8f0 0%, #ffe8d6 100%)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="mb-4 stat-icon"
                style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background:
                    "linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 20px rgba(255, 107, 53, 0.2)",
                }}
              >
                <i
                  className="fas fa-briefcase"
                  style={{ color: "white", fontSize: "40px" }}
                ></i>
              </div>
              <h2
                className="display-4 fw-bold mb-2"
                style={{ color: "#ff6b35" }}
              >
                15+
              </h2>
              <p className="fs-1 mb-0" style={{ color: "#666" }}>
                Courier Partners
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div
              className="card stat-card border-0 rounded-4 p-6 text-center h-100 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #f0f8ff 0%, #d6ebff 100%)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="mb-4 stat-icon"
                style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background:
                    "linear-gradient(135deg, #0066cc 0%, #0052a3 100%)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 20px rgba(0, 102, 204, 0.2)",
                }}
              >
                <i
                  className="fas fa-check-circle"
                  style={{ color: "white", fontSize: "40px" }}
                ></i>
              </div>
              <h2 className="display-4 fw-bold mb-2 blue-gradient">99.2%</h2>
              <p className="fs-1 mb-0" style={{ color: "#666" }}>
                Delivery Success Rate
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div
              className="card stat-card border-0 rounded-4 p-6 text-center h-100 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #f0fff4 0%, #d6f5e8 100%)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="mb-4 stat-icon"
                style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background:
                    "linear-gradient(135deg, #00b367 0%, #009956 100%)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 20px rgba(0, 179, 103, 0.2)",
                }}
              >
                <i
                  className="fas fa-map-location-dot"
                  style={{ color: "white", fontSize: "40px" }}
                ></i>
              </div>
              <h2
                className="display-4 fw-bold mb-2"
                style={{ color: "#00b367" }}
              >
                240+
              </h2>
              <p className="fs-1 mb-0" style={{ color: "#666" }}>
                Cities Covered
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div
              className="card stat-card border-0 rounded-4 p-6 text-center h-100 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #fff4f0 0%, #ffe8d6 100%)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="mb-4 stat-icon"
                style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background:
                    "linear-gradient(135deg, #ff1744 0%, #d91e63 100%)",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 20px rgba(255, 23, 68, 0.2)",
                }}
              >
                <i
                  className="fas fa-headset"
                  style={{ color: "white", fontSize: "40px" }}
                ></i>
              </div>
              <h2
                className="display-4 fw-bold mb-2"
                style={{ color: "#ff1744" }}
              >
                24/7
              </h2>
              <p className="fs-1 mb-0" style={{ color: "#666" }}>
                Customer Support
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
