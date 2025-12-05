import React from "react";

const Features = () => {
  return (
    <section className="py">
      <div className="container">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-5 order-md-1 text-center text-md-start">
              <img
                className="img-fluid mb-4"
                src="/assets/img/illustrations/ultimate-feature.png"
                alt=""
              />
            </div>
            <div className="col-md-6 text-center text-md-start">
              <h6 className="fw-bold fs-6 display-3 lh-sm">
                Features That Set <span className="orenge">Us Apart</span>
              </h6>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-4">
                    <div
                      className="py-4 mb-3"
                      style={{
                        background: "rgba(255, 107, 53, 0.1)",
                        borderRadius: "25%",
                        width: "clamp(80px, 25vw, 100px)",
                        height: "clamp(80px, 25vw, 100px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "left",
                      }}
                    >
                      <img
                        className="img-fluid"
                        src="/assets/img/illustrations/booking.png"
                        width="90"
                        alt=""
                        style={{ maxWidth: "50%" }}
                      />
                    </div>
                    <h5 className="fw-bold text-undefined">
                      Smart Courier Aggregation
                    </h5>
                    <p className="mt-2 mb-0">
                      Access India's largest network of verified logistics
                      providers through one powerful platform.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-4">
                    <div
                      className="py-4 mb-3"
                      style={{
                        background: "rgba(255, 107, 53, 0.1)",
                        borderRadius: "25%",
                        width: "clamp(80px, 25vw, 100px)",
                        height: "clamp(80px, 25vw, 100px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "left",
                      }}
                    >
                      <img
                        className="img-fluid"
                        src="/assets/img/illustrations/door-to-door.png"
                        width="90"
                        alt=""
                        style={{ maxWidth: "50%" }}
                      />
                    </div>
                    <h5 className="fw-bold text-undefined">
                      Flexible Pickup & Drop
                    </h5>
                    <p className="mt-2 mb-0">
                      Choose what works best for your schedule and budget with
                      multiple convenient options.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-4">
                    <div
                      className="py-4 mb-3"
                      style={{
                        background: "rgba(255, 107, 53, 0.1)",
                        borderRadius: "25%",
                        width: "clamp(80px, 25vw, 100px)",
                        height: "clamp(80px, 25vw, 100px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "left",
                      }}
                    >
                      <img
                        className="img-fluid"
                        src="/assets/img/illustrations/rupee-symbol.png"
                        width="90"
                        alt=""
                        style={{ maxWidth: "50%" }}
                      />
                    </div>
                    <h5 className="fw-bold text-undefined">
                      Crystal Clear Pricing
                    </h5>
                    <p className="mt-2 mb-0">
                      Complete transparency with no surprises, just honest and
                      upfront pricing.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-4">
                    <div
                      className="py-4 mb-3"
                      style={{
                        background: "rgba(255, 107, 53, 0.1)",
                        borderRadius: "25%",
                        width: "clamp(80px, 25vw, 100px)",
                        height: "clamp(80px, 25vw, 100px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "left",
                      }}
                    >
                      <img
                        className="img-fluid"
                        src="/assets/img/illustrations/customer-support.png"
                        width="90"
                        alt=""
                        style={{ maxWidth: "50%" }}
                      />
                    </div>
                    <h5 className="fw-bold text-undefined">
                      24/7 Expert Support
                    </h5>
                    <p className="mt-2 mb-0">
                      Round-the-clock assistance from our dedicated support team
                      and AI-powered help system.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
