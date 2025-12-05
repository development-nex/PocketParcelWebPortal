import React from "react";

const Services = () => {
  return (
    <section className="py-7 services" id="services">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-4 section-head">
            <h6 className="fw-bold fs-7 display-3 lh-sm">
              Our <span className="orenge">Services</span>
            </h6>
            <p className="mb-0">
              Pocket Parcel makes sending, receiving and managing parcels
              effortless — everything you need in one beautiful app.
            </p>
          </div>
        </div>
        <div className="row d-flex align-items-center">
          <div className="col-sm-6">
            <div className="row g-4">
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-1">
                    <i className="fas fa-paper-plane"></i>
                  </div>
                  <h5>Send parcels person-to-person instantly</h5>
                  <p>
                    Ship to friends, family, or buyers without needing a
                    business account. Just enter their address and send.
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-2">
                    <i className="fas fa-truck-fast"></i>
                  </div>
                  <h5>Pick your favorite Delivery Partner</h5>
                  <p>
                    See all available delivery partners along your route and
                    choose based on price, speed, or the brand you trust.
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-3">
                    <i className="fas fa-tags"></i>
                  </div>
                  <h5>See exact prices upfront</h5>
                  <p>
                    Compare what each delivery partner charges before you
                    book—no hidden fees, no surprises at checkout.
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-4">
                    <i className="fas fa-box-open"></i>
                  </div>
                  <h5>Easy pickup & returns in one go</h5>
                  <p>
                    Schedule your delivery partner's pickup from your door and
                    create return labels—all handled in a simple flow.
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-5">
                    <i className="fas fa-th-large"></i>
                  </div>
                  <h5>Everything in one app</h5>
                  <p>
                    No juggling multiple parcel apps. Send, track, return, and
                    manage all parcels from one dashboard.
                  </p>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="service-card h-100">
                  <div className="service-icon gradient-6">
                    <i className="fas fa-globe"></i>
                  </div>
                  <h5>Ship anywhere from one app</h5>
                  <p>
                    Send parcels within your city or across borders—domestic and
                    international shipping made simple.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-6 text-center">
            <img
              src="/assets/img/app_default_image.png"
              alt="Pocket Parcel mascot"
              className="img-fluid"
              style={{
                width: "100%",
                height: "auto",
                filter: "drop-shadow(0 12px 32px rgba(8, 2, 77, 0.363))",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
